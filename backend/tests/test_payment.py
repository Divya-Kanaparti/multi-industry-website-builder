import unittest

from types import SimpleNamespace
from unittest.mock import MagicMock, patch

from fastapi import HTTPException
from sqlalchemy.exc import IntegrityError

from app.services.order_service import (
    checkout_website,
    process_checkout,
    serialize_order,
    TIER_PRICES
)


class TestPaymentService(unittest.TestCase):

    def setUp(self):

        self.db = MagicMock()

        self.user_id = 1

        self.payload = SimpleNamespace(
            website_id=1,
            template_id=2,
            payment_method="mock_sandbox"
        )

    # 1. Verify fixed template pricing
    def test_template_prices(self):

        self.assertEqual(TIER_PRICES["basic"], 999)
        self.assertEqual(TIER_PRICES["standard"], 1999)
        self.assertEqual(TIER_PRICES["professional"], 2999)
        self.assertEqual(TIER_PRICES["premium"], 3999)

    # 2. Reject unsupported payment methods
    def test_invalid_payment_method(self):

        self.payload.payment_method = "live_payment"

        with self.assertRaises(HTTPException) as context:

            process_checkout(
                self.db,
                self.user_id,
                self.payload
            )

        self.assertEqual(
            context.exception.status_code,
            400
        )

        self.db.add.assert_not_called()

    # 3. Reject nonexistent websites
    def test_website_not_found(self):

        self.db.scalars.return_value.first.return_value = None

        with self.assertRaises(HTTPException) as context:

            process_checkout(
                self.db,
                self.user_id,
                self.payload
            )

        self.assertEqual(
            context.exception.status_code,
            404
        )

    # 4. Reject unauthorized website ownership
    def test_invalid_website_owner(self):

        website = SimpleNamespace(
            id=1,
            user_id=99
        )

        self.db.scalars.return_value.first.return_value = website

        with self.assertRaises(HTTPException) as context:

            process_checkout(
                self.db,
                self.user_id,
                self.payload
            )

        self.assertEqual(
            context.exception.status_code,
            404
        )

        self.db.add.assert_not_called()

    # 5. Verify successful transaction commit
    @patch("app.services.order_service.process_checkout")
    def test_successful_checkout(self, mock_process):

        mock_process.return_value = {
            "slug": "apex-hospital",
            "live_url": "/site/apex-hospital"
        }

        response = checkout_website(
            self.db,
            self.user_id,
            self.payload
        )

        self.assertEqual(
            response["slug"],
            "apex-hospital"
        )

        self.db.commit.assert_called_once()
        self.db.rollback.assert_not_called()

    # 6. Verify rollback when checkout fails
    @patch("app.services.order_service.process_checkout")
    def test_checkout_rollback(self, mock_process):

        mock_process.side_effect = RuntimeError(
            "Database failure"
        )

        with self.assertRaises(RuntimeError):

            checkout_website(
                self.db,
                self.user_id,
                self.payload
            )

        self.db.rollback.assert_called_once()
        self.db.commit.assert_not_called()

    # 7. Verify retry after duplicate-key conflict
    @patch("app.services.order_service.process_checkout")
    def test_concurrent_checkout_retry(self, mock_process):

        duplicate_error = IntegrityError(
            "INSERT",
            {},
            Exception(1062, "Duplicate entry")
        )

        mock_process.side_effect = [
            duplicate_error,
            {
                "slug": "apex-hospital-2"
            }
        ]

        response = checkout_website(
            self.db,
            self.user_id,
            self.payload
        )

        self.assertEqual(
            response["slug"],
            "apex-hospital-2"
        )

        self.assertEqual(mock_process.call_count, 2)

        self.db.rollback.assert_called_once()
        self.db.commit.assert_called_once()

    # 8. Verify failure after maximum retries
    @patch("app.services.order_service.process_checkout")
    def test_maximum_retry_failure(self, mock_process):

        mock_process.side_effect = IntegrityError(
            "INSERT",
            {},
            Exception(1062, "Duplicate entry")
        )

        with self.assertRaises(HTTPException) as context:

            checkout_website(
                self.db,
                self.user_id,
                self.payload
            )

        self.assertEqual(
            context.exception.status_code,
            409
        )

        self.assertEqual(mock_process.call_count, 3)

        self.assertEqual(self.db.rollback.call_count, 3)

        self.db.commit.assert_not_called()


if __name__ == "__main__":
    unittest.main()