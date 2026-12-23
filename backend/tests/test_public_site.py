import unittest

from types import SimpleNamespace
from unittest.mock import MagicMock, patch

from fastapi import HTTPException

from app.services.public_site_service import get_public_site


class TestPublicSiteService(unittest.TestCase):

    def setUp(self):

        self.db = MagicMock()

        self.slug = "apex-hospital"

        self.website = SimpleNamespace(
            id=1,
            user_id=1,
            slug=self.slug,
            is_published=True,
            selected_template_id=1,
            industry="hospital"
        )

        self.paid_order = SimpleNamespace(
            id=1,
            payment_status="paid"
        )

        self.template = SimpleNamespace(
            id=1,
            tier_name="Basic",
            price=999,
            included_features=[]
        )

        self.theme = SimpleNamespace(
            id=1,
            industry_key="hospital",
            display_name="Hospital",
            primary_color="#0369a1",
            secondary_color="#0d9488",
            accent_color="#e0f2fe",
            banner_image_url=None,
            font_style="Inter",
            icon_set=["heart-pulse"]
        )

        self.website_data = {
            "id": 1,
            "user_id": 1,
            "company_name": "Apex Hospital",
            "tagline": "Your health, our priority",
            "industry": "hospital",
            "about_company": "Quality healthcare services",

            "founder_photo_url": "https://example.com/founder.jpg",
            "about_founder": "Experienced medical professional",

            "total_projects": 100,
            "total_clients": 5000,

            "google_map_link": "Hyderabad",

            "contact_details": {
                "phone": "9876543210",
                "email": "contact@example.com",
                "address": "Hyderabad"
            },

            "services": [
                {
                    "title": "Cardiology",
                    "description": "Heart care"
                }
            ],

            "portfolio": [
                {
                    "title": "Healthcare Project"
                }
            ],

            "gallery_urls": [
                "https://example.com/hospital.jpg"
            ],

            "reviews": [
                {
                    "client_name": "Customer",
                    "rating": 5,
                    "comment": "Excellent service"
                }
            ]
        }

    # Helper to simulate database query results
    def mock_database_results(self, *values):

        results = []

        for value in values:

            result = MagicMock()
            result.first.return_value = value

            results.append(result)

        self.db.scalars.side_effect = results

    # 1. Invalid or unpublished website
    def test_website_not_found(self):

        self.mock_database_results(None)

        with self.assertRaises(HTTPException) as context:

            get_public_site(self.db, self.slug)

        self.assertEqual(
            context.exception.status_code,
            404
        )

    # 2. Website has no purchased template
    def test_missing_selected_template(self):

        self.website.selected_template_id = None

        self.mock_database_results(self.website)

        with self.assertRaises(HTTPException) as context:

            get_public_site(self.db, self.slug)

        self.assertEqual(
            context.exception.status_code,
            404
        )

    # 3. Published website without successful payment
    def test_unpaid_website(self):

        self.mock_database_results(
            self.website,
            None
        )

        with self.assertRaises(HTTPException) as context:

            get_public_site(self.db, self.slug)

        self.assertEqual(
            context.exception.status_code,
            404
        )

    # 4. Missing template
    def test_template_not_found(self):

        self.mock_database_results(
            self.website,
            self.paid_order,
            self.theme
        )

        self.db.get.return_value = None

        with self.assertRaises(HTTPException) as context:

            get_public_site(self.db, self.slug)

        self.assertEqual(
            context.exception.status_code,
            404
        )

    # 5. Missing industry theme
    def test_industry_theme_not_found(self):

        self.mock_database_results(
            self.website,
            self.paid_order,
            None
        )

        self.db.get.return_value = self.template

        with self.assertRaises(HTTPException) as context:

            get_public_site(self.db, self.slug)

        self.assertEqual(
            context.exception.status_code,
            404
        )

    # 6. Basic template content restrictions
    @patch("app.services.public_site_service.website_data")
    def test_basic_template(self, mock_website_data):

        self.mock_database_results(
            self.website,
            self.paid_order,
            self.theme
        )

        self.db.get.return_value = self.template

        mock_website_data.return_value = self.website_data

        result = get_public_site(self.db, self.slug)

        website = result["website"]

        self.assertTrue(result["published"])
        self.assertIsNone(website["about_founder"])
        self.assertEqual(website["total_clients"], 0)
        self.assertIsNone(website["google_map_link"])
        self.assertEqual(website["portfolio"], [])
        self.assertEqual(website["gallery_urls"], [])
        self.assertEqual(website["reviews"], [])

    # 7. Standard template content restrictions
    @patch("app.services.public_site_service.website_data")
    def test_standard_template(self, mock_website_data):

        self.template.tier_name = "Standard"
        self.template.price = 1999

        self.mock_database_results(
            self.website,
            self.paid_order,
            self.theme
        )

        self.db.get.return_value = self.template

        mock_website_data.return_value = self.website_data

        result = get_public_site(self.db, self.slug)

        website = result["website"]

        self.assertIsNotNone(website["about_founder"])
        self.assertEqual(website["total_clients"], 5000)
        self.assertIsNotNone(website["google_map_link"])
        self.assertEqual(website["portfolio"], [])
        self.assertEqual(website["gallery_urls"], [])
        self.assertEqual(website["reviews"], [])

    # 8. Premium template includes all sections
    @patch("app.services.public_site_service.website_data")
    def test_premium_template(self, mock_website_data):

        self.template.tier_name = "Premium"
        self.template.price = 3999

        self.mock_database_results(
            self.website,
            self.paid_order,
            self.theme
        )

        self.db.get.return_value = self.template

        mock_website_data.return_value = self.website_data

        result = get_public_site(self.db, self.slug)

        website = result["website"]

        self.assertTrue(result["published"])
        self.assertEqual(website["total_clients"], 5000)
        self.assertEqual(len(website["portfolio"]), 1)
        self.assertEqual(len(website["gallery_urls"]), 1)
        self.assertEqual(len(website["reviews"]), 1)

        # Internal account IDs must not be exposed
        self.assertNotIn("user_id", website)
        self.assertNotIn("id", website)

        self.assertEqual(
            website["slug"],
            "apex-hospital"
        )


if __name__ == "__main__":
    unittest.main()