import ast
import unittest
from pathlib import Path

from alembic.config import Config
from alembic.script import ScriptDirectory
from sqlalchemy import CheckConstraint, ForeignKeyConstraint, UniqueConstraint

from app.models import Base

BACKEND = Path(__file__).resolve().parents[1]
REVISION = BACKEND / "alembic" / "versions" / "0001_initial.py"


def operation_calls(function, operation):
    return [
        node for node in ast.walk(function)
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute)
        and isinstance(node.func.value, ast.Name) and node.func.value.id == "op"
        and node.func.attr == operation
    ]


class MigrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tree = ast.parse(REVISION.read_text(encoding="utf-8"))
        cls.functions = {node.name: node for node in cls.tree.body if isinstance(node, ast.FunctionDef)}

    def test_revision_graph_and_configuration(self):
        scripts = ScriptDirectory.from_config(Config(str(BACKEND / "alembic.ini")))
        self.assertEqual(scripts.get_heads(), ["0001_initial"])
        self.assertIsNone(scripts.get_revision("0001_initial").down_revision)
        env = (BACKEND / "alembic" / "env.py").read_text(encoding="utf-8")
        compile(env, "env.py", "exec")
        self.assertIn("Base.metadata", env)
        self.assertIn("settings.DATABASE_URL", env)
        self.assertIn("run_migrations_offline", env)
        self.assertIn("run_migrations_online", env)

    def test_upgrade_matches_metadata(self):
        creates = operation_calls(self.functions["upgrade"], "create_table")
        names = [ast.literal_eval(call.args[0]) for call in creates]
        self.assertEqual(len(names), len(set(names)))
        self.assertEqual(set(names), set(Base.metadata.tables))
        seen = set()
        for call, name in zip(creates, names):
            table = Base.metadata.tables[name]
            columns, checks, foreign_keys, uniques = {}, set(), set(), set()
            for arg in call.args[1:]:
                kind = arg.func.attr
                if kind == "Column":
                    kw = {k.arg: k.value for k in arg.keywords}
                    columns[ast.literal_eval(arg.args[0])] = (
                        ast.unparse(arg.args[1]), ast.literal_eval(kw["nullable"]),
                        ast.literal_eval(kw["primary_key"]) if "primary_key" in kw else False,
                        "server_default" in kw,
                    )
                elif kind == "CheckConstraint":
                    checks.add((ast.literal_eval(arg.args[0]), next(
                        (ast.literal_eval(k.value) for k in arg.keywords if k.arg == "name"), None)))
                elif kind == "ForeignKeyConstraint":
                    foreign_keys.add((tuple(ast.literal_eval(arg.args[0])), tuple(ast.literal_eval(arg.args[1])),
                                      next((ast.literal_eval(k.value) for k in arg.keywords if k.arg == "ondelete"), None)))
                elif kind == "UniqueConstraint":
                    uniques.add(tuple(ast.literal_eval(a) for a in arg.args))
                else:
                    self.fail(f"Unexpected migration argument {kind}")
            with self.subTest(table=name):
                self.assertEqual(columns, {c.name: ("sa." + repr(c.type), c.nullable, c.primary_key,
                                                    c.server_default is not None) for c in table.c})
                self.assertEqual(checks, {(str(c.sqltext), c.name) for c in table.constraints if isinstance(c, CheckConstraint)})
                self.assertEqual(foreign_keys, {
                    (tuple(e.parent.name for e in c.elements), tuple(e.target_fullname for e in c.elements), c.ondelete)
                    for c in table.constraints if isinstance(c, ForeignKeyConstraint)
                })
                self.assertEqual(uniques, {tuple(c.columns.keys()) for c in table.constraints if isinstance(c, UniqueConstraint)})
                for _, targets, _ in foreign_keys:
                    self.assertTrue(all(target.split(".")[0] in seen for target in targets))
            seen.add(name)

    def test_indexes_and_reverse_downgrade(self):
        indexes = operation_calls(self.functions["upgrade"], "create_index")
        actual = {
            (ast.literal_eval(c.args[0]), ast.literal_eval(c.args[1]), tuple(ast.literal_eval(c.args[2])),
             next(ast.literal_eval(k.value) for k in c.keywords if k.arg == "unique"))
            for c in indexes
        }
        expected = {(i.name, t.name, tuple(c.name for c in i.columns), bool(i.unique))
                    for t in Base.metadata.tables.values() for i in t.indexes}
        self.assertEqual(actual, expected)
        creates = operation_calls(self.functions["upgrade"], "create_table")
        drops = operation_calls(self.functions["downgrade"], "drop_table")
        self.assertEqual([ast.literal_eval(c.args[0]) for c in drops],
                         [ast.literal_eval(c.args[0]) for c in reversed(creates)])
        self.assertFalse(any(isinstance(n, ast.Attribute) and n.attr in {"create_all", "drop_all"}
                             for n in ast.walk(self.tree)))
