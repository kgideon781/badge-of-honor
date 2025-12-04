# ARSH Reviewer Badge of Honor

A Flask web application for displaying and managing digital badges for ARSH (Afrique Research Support Hub) reviewers.

## Features

- **Dynamic Badge Generation**: Creates personalized badges with reviewer information
- **Regional Cohorts**: Supports East African, Southern African, and West & Central Africa regions
- **QR Code Verification**: Each badge includes a QR code for authenticity verification
- **Print-Friendly**: Download badges via browser's print function (Save as PDF)
- **Social Sharing**: Share badges on LinkedIn, Twitter, and Facebook
- **Email Signatures**: Generate HTML email signatures with badge information
- **Search & Filter**: Easy search by name/email and filter by region

## Key Changes

### Badge Description
The badge now includes specific, personalized text:
> "In recognition of your valuable contribution as a reviewer, ensuring a fair, rigorous, and high-quality selection process for the ARSH [Region] cohort."

### APHRC Logo
- Added APHRC logo to the badge
- Logo displays on screen and prints correctly

### Print Functionality
- Fixed print overflow issues
- Badge now fits on a single A4 page
- All colors and images print correctly
- QR codes and logos display properly in print

## Installation

1. Install Python 3.8 or higher

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the application:
```bash
python app.py
```

4. Open your browser and navigate to:
```
http://localhost:5000
```

## Deployment

For production deployment with Gunicorn:

```bash
gunicorn -w 4 -b 0.0.0.0:8000 app:app
```

## File Structure

```
Badge of Honor/
├── app.py                          # Flask application
├── requirements.txt                # Python dependencies
├── Complete_ARSH_Reviewers.csv    # Reviewer data
├── templates/
│   ├── index.html                 # Search page
│   ├── badge.html                 # Badge display page
│   └── verify.html                # Verification page
└── static/
    ├── css/
    │   └── styles.css             # Styling with print support
    └── js/
        └── main.js                # Frontend functionality
```

## Data Format

The CSV file should have these columns:
- `Name of Reviewer`: Full name
- `Reviewer Email`: Email address (used for unique ID generation)
- `Satellite`: Region (East African, Southern African, or West & Central Africa)

## Usage

### Viewing Badges
1. Visit the homepage
2. Search for a reviewer by name or email
3. Filter by region if needed
4. Click on a reviewer card to view their badge

### Downloading Badges
1. Open a badge page
2. Click "Download Badge (Print/Save as PDF)"
3. Use your browser's print dialog to save as PDF
4. All elements (logo, QR code, colors) will be preserved

### Sharing Badges
- Use social media buttons to share on LinkedIn, Twitter, or Facebook
- Copy the badge link to share directly
- Copy email signature HTML for professional correspondence

### Verifying Badges
- Scan the QR code on any badge
- Or visit the verification URL
- See authentic badge information and confirmation

## Technical Details

- **Backend**: Flask (Python)
- **Frontend**: Vanilla JavaScript, CSS3
- **QR Codes**: Python qrcode library
- **Data**: CSV with pandas for processing
- **Print**: CSS @media print with exact color preservation

## Browser Compatibility

- Chrome/Edge (recommended for best print results)
- Firefox
- Safari

## Support

For issues or questions, contact the APHRC technical team.

## License

© 2025 African Population and Health Research Centre (APHRC)
