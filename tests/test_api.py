import unittest
from unittest.mock import patch


from fastapi.testclient import TestClient
from src.api import app

class TestAPI(unittest.TestCase):

    def setUp(self):
        self.client = TestClient(app)

    def test_health_check(self):
        response = self.client.get("/health")
        
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "ok"})

    def test_short_question(self):
        response = self.client.post(
            "/ask",
            json={"question": "Hi"}
        )

        self.assertEqual(response.status_code, 422)

    def test_empty_question(self):
        response = self.client.post(
            "/ask",
            json={"question": ""}
        )

        self.assertEqual(response.status_code, 422)

    
    def test_ask_returns_answer_and_sources(self):
        matches = [
            {
                "source": "access_control_policy.txt",
                "section": "3. Account Termination",
                "chunk_id": "3",
                "text": "Employee accounts must be disabled within 24 hours.",
                "similarity": 0.95
            }
        ]

        with patch(
            "src.api.search_stored_policies",
            return_value=matches
        ):
            with patch(
                "src.api.generate_answer",
                return_value="Accounts must be disabled within 24 hours."
            ):
                response = self.client.post(
                    "/ask",
                    json={"question": "When must accounts be disabled?"}
                )

        self.assertEqual(response.status_code, 200)

        data = response.json()

        self.assertEqual(
            data["answer"],
            "Accounts must be disabled within 24 hours."
        )
        self.assertEqual(len(data["sources"]), 1)
        self.assertEqual(
            data["sources"][0]["section"],
            "3. Account Termination"
        )



    