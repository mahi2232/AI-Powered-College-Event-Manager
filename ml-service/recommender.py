from flask import Flask, request, jsonify
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json

    user_interests = " ".join(data["interests"])
    events = data["events"]

    event_texts = [
        f"{e['title']} {e['description']} {' '.join(e.get('tags', []))}"
        for e in events
    ]

    vectorizer = TfidfVectorizer(stop_words="english")
    vectors = vectorizer.fit_transform([user_interests] + event_texts)

    similarity_scores = cosine_similarity(vectors[0:1], vectors[1:])[0]

    ranked_events = sorted(
        zip(events, similarity_scores),
        key=lambda x: x[1],
        reverse=True
    )

    recommended = [event for event, score in ranked_events if score > 0.1]

    return jsonify(recommended[:5])  #top 5

if __name__ == "__main__":
    app.run(port=5000)
