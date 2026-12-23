import unittest

from app.utils.slug_generator import (
    slugify_company_name,
    generate_unique_slug
)


class TestSlugGenerator(unittest.TestCase):

    def test_normal_company_name(self):
        self.assertEqual(
            slugify_company_name("Apex Hospital"),
            "apex-hospital"
        )

    def test_special_characters(self):
        self.assertEqual(
            slugify_company_name("Tech & Software!"),
            "tech-software"
        )

    def test_empty_company_name(self):
        self.assertEqual(
            slugify_company_name(""),
            "business"
        )

    def test_only_special_characters(self):
        self.assertEqual(
            slugify_company_name("@#$%"),
            "business"
        )

    def test_duplicate_company_name(self):
        existing_slugs = {"apex-hospital"}

        result = generate_unique_slug(
            "Apex Hospital",
            existing_slugs.__contains__
        )

        self.assertEqual(result, "apex-hospital-2")

    def test_multiple_duplicates(self):
        existing_slugs = {
            "apex-hospital",
            "apex-hospital-2"
        }

        result = generate_unique_slug(
            "Apex Hospital",
            existing_slugs.__contains__
        )

        self.assertEqual(result, "apex-hospital-3")

    def test_long_company_name(self):
        result = slugify_company_name("a" * 500)

        self.assertLessEqual(len(result), 200)

    def test_unicode_characters(self):
        self.assertEqual(
            slugify_company_name("Café"),
            "cafe"
        )


if __name__ == "__main__":
    unittest.main()