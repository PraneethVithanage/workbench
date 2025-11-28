from flask import Flask, request, jsonify


app = Flask(__name__)


PATTERNS = [
{"name": "monolith", "tags": ["small", "low-scale"]},
{"name": "microservices", "tags": ["scale", "flexibility"]},
{"name": "serverless", "tags": ["spiky", "cost-sensitive"]},
{"name": "event-driven", "tags": ["async", "high-throughput"]},
]


def score_patterns(req):
scores = []
users = req.get("expectedDailyUsers")
spike = req.get("concurrentUploads")
budget = req.get("constraints", {}).get("budget", "medium")


for p in PATTERNS:
s = 0
if users and users > 10000 and "scale" in p["tags"]:
s += 3
if spike and spike > 1000 and "spiky" in p["tags"]:
s += 3
if budget == "low" and "cost-sensitive" in p["tags"]:
s += 2
if "async" in p["tags"] and req.get("needsAsync", False):
s += 2
scores.append((p["name"], s))


scores.sort(key=lambda x: -x[1])
return scores


@app.route("/suggest", methods=["POST"])
def suggest():
data = request.json or {}


normalized = {
"expectedDailyUsers": data.get("expectedDailyUsers"),
"concurrentUploads": data.get("concurrentUploads"),
"needsAsync": data.get("needsAsync", False),
"constraints": data.get("constraints", {}),
}


pattern_scores = score_patterns(normalized)
top = pattern_scores[0][0]


components = {
"microservices": [
"API Gateway",
"Auth Service",
"User Service",
"Object Storage",
"Message Queue",
"Worker Pool",
"RDS",
"Redis",
],
"serverless": ["API Gateway", "Auth", "S3", "Lambda", "DynamoDB", "CloudFront"],
"event-driven": [
"API Gateway",
"Producer",
"Message Queue",
"Consumer Workers",
"Data Lake",
],
"monolith": ["Single Deployable", "RDBMS"],
}


risks = []
if normalized["constraints"].get("dataResidency"):
risks.append("Ensure cloud region matches data residency requirement")
app.run(debug=True)