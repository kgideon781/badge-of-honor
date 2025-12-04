from flask import Flask, render_template, jsonify, request
import pandas as pd
import qrcode
from io import BytesIO
import base64
import hashlib

app = Flask(__name__)

try:
    df_reviewers = pd.read_csv('Complete_ARSH_Reviewers.csv')
except FileNotFoundError:
    print("ERROR: 'Complete_ARSH_Reviewers.csv' not found.")
    df_reviewers = pd.DataFrame(columns=['Name of Reviewer', 'Reviewer Email', 'Satellite'])


def generate_reviewer_id(email):
    """Generate a unique ID for each reviewer based on email"""
    return hashlib.md5(email.lower().encode()).hexdigest()[:12]


def get_reviewer_by_id(reviewer_id):
    """Get reviewer information by ID"""
    for _, row in df_reviewers.iterrows():
        if generate_reviewer_id(row['Reviewer Email']) == reviewer_id:
            return {
                'name': row['Name of Reviewer'],
                'email': row['Reviewer Email'],
                'satellite': row['Satellite'],
                'id': reviewer_id
            }
    return None


def generate_qr_code(data, size=10):
    """Generate QR code and return as base64 string"""
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=size,
        border=2,
    )
    qr.add_data(data)
    qr.make(fit=True)
    img = qr.make_image(fill_color="black", back_color="white")

    buffered = BytesIO()
    img.save(buffered, format="PNG")
    img_str = base64.b64encode(buffered.getvalue()).decode("utf-8")
    return f"data:image/png;base64,{img_str}"


@app.route('/')
def index():
    """Main search page"""
    return render_template('index.html')


@app.route('/api/reviewers')
def get_all_reviewers():
    """Get all reviewers for the initial page load"""
    reviewers_list = []
    for _, row in df_reviewers.iterrows():
        try:
            email = str(row['Reviewer Email'])
            name = str(row['Name of Reviewer'])
            satellite = str(row['Satellite'])

            if pd.isna(email) or pd.isna(name):
                continue

            reviewer_id = generate_reviewer_id(email)
            reviewers_list.append({
                'id': reviewer_id,
                'name': name,
                'email': email,
                'satellite': satellite,
                'badge_url': f'/badge/{reviewer_id}'
            })
        except Exception as e:
            print(f"Error processing row: {row}. Error: {e}")

    return jsonify(reviewers_list)


@app.route('/badge/<reviewer_id>')
def badge(reviewer_id):
    """Display the badge page for a specific reviewer"""
    reviewer = get_reviewer_by_id(reviewer_id)
    if not reviewer:
        return "Reviewer not found", 404

    verification_url = request.url_root + f'verify/{reviewer_id}'
    qr_code = generate_qr_code(verification_url, size=8)

    return render_template('badge.html',
                           reviewer=reviewer,
                           qr_code=qr_code,
                           verification_url=verification_url)


@app.route('/verify/<reviewer_id>')
def verify(reviewer_id):
    """Verification page when QR code is scanned"""
    reviewer = get_reviewer_by_id(reviewer_id)
    if not reviewer:
        return render_template('verify.html', valid=False)

    return render_template('verify.html', valid=True, reviewer=reviewer)


if __name__ == '__main__':
    app.run(debug=True)
