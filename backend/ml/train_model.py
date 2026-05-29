# backend/ml/train_model.py
# ─────────────────────────────────────────────────────────────────────────────
# HelpNear Phase 4 — ML Model Training Script
# Run this ONCE to train and save the model:
#   cd backend
#   python ml/train_model.py
# ─────────────────────────────────────────────────────────────────────────────

import os
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import joblib

# ── Paths ──────────────────────────────────────────────────────────────────────
BASE_DIR   = os.path.dirname(os.path.abspath(__file__))
CSV_PATH   = os.path.join(BASE_DIR, "training_data.csv")
MODEL_PATH = os.path.join(BASE_DIR, "emergency_model.pkl")


def train():
    print("🤖 HelpNear ML — Training Emergency Recommendation Model")
    print("=" * 55)

    # ── Step 1: Load dataset ───────────────────────────────────────────────────
    print("\n📂 Loading training data...")
    df = pd.read_csv(CSV_PATH)
    print(f"   ✅ Loaded {len(df)} training samples")
    print(f"   Columns: {list(df.columns)}")

    # ── Step 2: Prepare features and target ────────────────────────────────────
    # Features the model uses to predict recommendation
    # open_status: 1 = open, 0 = closed
    X = df[["rating", "distance_km", "open_status"]]
    y = df["recommended"]   # 1 = recommend this place, 0 = don't recommend

    print(f"\n📊 Dataset breakdown:")
    print(f"   Recommended places    : {y.sum()}")
    print(f"   Not recommended places: {(y == 0).sum()}")

    # ── Step 3: Split data into training and test sets ─────────────────────────
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    print(f"\n📋 Train samples: {len(X_train)}  |  Test samples: {len(X_test)}")

    # ── Step 4: Train Random Forest Classifier ─────────────────────────────────
    # Random Forest = many decision trees working together
    # n_estimators = number of trees (100 is a good beginner value)
    print("\n🌲 Training Random Forest Classifier...")
    model = RandomForestClassifier(
        n_estimators=100,    # 100 decision trees
        max_depth=5,         # max depth of each tree (keeps it simple)
        random_state=42,     # makes results repeatable
    )
    model.fit(X_train, y_train)
    print("   ✅ Model trained successfully!")

    # ── Step 5: Evaluate accuracy ──────────────────────────────────────────────
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"\n📈 Model Accuracy: {accuracy * 100:.1f}%")
    print("\n📊 Classification Report:")
    print(classification_report(y_test, y_pred,
                                 target_names=["Not Recommended", "Recommended"]))

    # ── Step 6: Show feature importance ───────────────────────────────────────
    features = ["rating", "distance_km", "open_status"]
    importances = model.feature_importances_
    print("🔍 Feature Importance (what matters most):")
    for feat, imp in zip(features, importances):
        bar = "█" * int(imp * 40)
        print(f"   {feat:<15}: {bar} {imp:.3f}")

    # ── Step 7: Save model to disk ─────────────────────────────────────────────
    joblib.dump(model, MODEL_PATH)
    print(f"\n💾 Model saved to: {MODEL_PATH}")
    print("\n🚀 Training complete! You can now run the Flask backend.")
    print("   python app.py")


if __name__ == "__main__":
    train()
