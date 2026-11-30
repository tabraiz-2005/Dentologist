from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_health():
    assert client.get("/health").json() == {"ok": True}

def test_hot_lead():
    r = client.post("/score", json={"locations": "4-10", "monthlyBudget": "10k+", "goals": ["Implants", "Invisalign"], "website": "x.com"})
    assert r.json() == {"score": 90, "tier": "hot"}

def test_nurture_lead():
    r = client.post("/score", json={"locations": "1", "monthlyBudget": "<2k", "goals": []})
    assert r.json()["tier"] == "nurture"
