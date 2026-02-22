"""
Train toxicity detection model using TF-IDF + Logistic Regression.
Uses the Wikipedia toxic comment dataset (train.csv).
"""

import csv
import re
import pickle
from pathlib import Path

import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.multioutput import MultiOutputClassifier
from sklearn.metrics import classification_report, accuracy_score

# Paths
DATASET_DIR = Path(__file__).parent / "datasets"
TRAIN_CSV = DATASET_DIR / "train.csv" / "train.csv"
MODEL_DIR = Path(__file__).parent / "model"
MODEL_DIR.mkdir(exist_ok=True)

# Category mapping for frontend (Insult, Threat, Obscene, Hate Speech)
CATEGORY_COLUMNS = ["toxic", "severe_toxic", "obscene", "threat", "insult", "identity_hate"]
CATEGORY_MAP = {
    "insult": "Insult",
    "threat": "Threat",
    "obscene": "Obscene",
    "identity_hate": "Hate Speech",
    "toxic": "Toxic",
    "severe_toxic": "Severe Toxic",
}


def load_train_data():
    """Load and preprocess training data."""
    print("Loading dataset...")
    df = pd.read_csv(TRAIN_CSV)
    print(f"  Loaded {len(df):,} samples")

    # Fill NaN comment_text
    df["comment_text"] = df["comment_text"].fillna("")

    # Basic text cleaning
    def clean_text(text):
        text = str(text).lower()
        text = re.sub(r"https?://\S+|www\.\S+", "", text)
        text = re.sub(r"<[^>]+>", "", text)
        text = re.sub(r"[^\w\s]", " ", text)
        text = re.sub(r"\s+", " ", text).strip()
        return text

    df["comment_text_clean"] = df["comment_text"].apply(clean_text)
    return df


def train_binary_classifier(X_train, y_binary):
    """Train binary toxic vs non-toxic classifier."""
    print("\nTraining binary classifier (Toxic vs Non-Toxic)...")
    clf = LogisticRegression(max_iter=500, C=1.0, solver="lbfgs", random_state=42)
    clf.fit(X_train, y_binary)
    return clf


def train_category_classifier(X_train, y_categories):
    """Train multi-output classifier for toxicity categories."""
    print("\nTraining category classifier (multi-label)...")
    base_clf = LogisticRegression(max_iter=500, C=1.0, solver="lbfgs", random_state=42)
    clf = MultiOutputClassifier(base_clf, n_jobs=-1)
    clf.fit(X_train, y_categories)
    return clf


def main():
    df = load_train_data()

    # Binary target: toxic if any category is 1
    y_binary = (df[CATEGORY_COLUMNS].sum(axis=1) > 0).astype(int)
    y_categories = df[CATEGORY_COLUMNS].values

    # TF-IDF vectorization
    print("\nFitting TF-IDF vectorizer...")
    vectorizer = TfidfVectorizer(
        max_features=50000,
        ngram_range=(1, 2),
        min_df=2,
        max_df=0.95,
        sublinear_tf=True,
    )
    X = vectorizer.fit_transform(df["comment_text_clean"])

    # Split for validation
    X_train, X_val, y_bin_train, y_bin_val, y_cat_train, y_cat_val = train_test_split(
        X, y_binary, y_categories, test_size=0.15, random_state=42, stratify=y_binary
    )

    # Train models
    binary_clf = train_binary_classifier(X_train, y_bin_train)
    category_clf = train_category_classifier(X_train, y_cat_train)

    # Evaluate
    print("\n--- Binary classifier (validation) ---")
    y_bin_pred = binary_clf.predict(X_val)
    print(f"Accuracy: {accuracy_score(y_bin_val, y_bin_pred):.4f}")
    print(classification_report(y_bin_val, y_bin_pred, target_names=["Non-Toxic", "Toxic"]))

    print("\n--- Category classifier (validation) ---")
    y_cat_pred = category_clf.predict(X_val)
    for i, col in enumerate(CATEGORY_COLUMNS):
        acc = accuracy_score(y_cat_val[:, i], y_cat_pred[:, i])
        print(f"  {col}: {acc:.4f}")

    # Save models
    artifacts = {
        "vectorizer": vectorizer,
        "binary_clf": binary_clf,
        "category_clf": category_clf,
        "category_columns": CATEGORY_COLUMNS,
        "category_map": CATEGORY_MAP,
    }
    model_path = MODEL_DIR / "toxicity_model.pkl"
    with open(model_path, "wb") as f:
        pickle.dump(artifacts, f)

    print(f"\nModel saved to {model_path}")
    print("Training complete.")


if __name__ == "__main__":
    main()
