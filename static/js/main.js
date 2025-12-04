let allReviewers = [];
let filteredReviewers = [];

document.addEventListener('DOMContentLoaded', () => {
    loadReviewers();
    document.getElementById('searchInput').addEventListener('input', filterReviewers);
    document.getElementById('satelliteFilter').addEventListener('change', filterReviewers);
});

async function loadReviewers() {
    const loadingSpinner = document.getElementById('loadingSpinner');
    const resultsSection = document.getElementById('resultsSection');

    loadingSpinner.style.display = 'block';
    resultsSection.style.display = 'none';

    try {
        const response = await fetch('/api/reviewers');
        allReviewers = await response.json();
        filteredReviewers = allReviewers;

        displayReviewers(filteredReviewers);
        updateResultsCount(filteredReviewers.length);

        loadingSpinner.style.display = 'none';
        resultsSection.style.display = 'block';
    } catch (error) {
        console.error('Error loading reviewers:', error);
        loadingSpinner.innerHTML = '<p style="color: #e74c3c;">Failed to load reviewers. Please refresh the page.</p>';
    }
}

function filterReviewers() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const satelliteFilter = document.getElementById('satelliteFilter').value;

    filteredReviewers = allReviewers.filter(reviewer => {
        const matchesSearch = reviewer.name.toLowerCase().includes(searchTerm) ||
                            (reviewer.email && reviewer.email.toLowerCase().includes(searchTerm));
        const matchesSatellite = !satelliteFilter || reviewer.satellite === satelliteFilter;

        return matchesSearch && matchesSatellite;
    });

    displayReviewers(filteredReviewers);
    updateResultsCount(filteredReviewers.length);
}

function displayReviewers(reviewers) {
    const reviewerList = document.getElementById('reviewerList');

    if (reviewers.length === 0) {
        reviewerList.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="2" style="margin: 0 auto 20px; display: block;">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.35-4.35"/>
                </svg>
                <h3 style="color: #6c757d; margin-bottom: 10px;">No reviewers found</h3>
                <p style="color: #adb5bd;">Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    reviewerList.innerHTML = reviewers.map(reviewer => `
        <div class="reviewer-card" onclick="window.location.href='/badge/${reviewer.id}'">
            <h3>${escapeHtml(reviewer.name)}</h3>
            <p class="email">${escapeHtml(reviewer.email || '')}</p>
            <span class="satellite">${escapeHtml(reviewer.satellite)}</span>
        </div>
    `).join('');
}

function updateResultsCount(count) {
    const resultsCount = document.getElementById('resultsCount');
    const total = allReviewers.length;

    if (count === total) {
        resultsCount.textContent = `Showing all ${total} reviewers`;
    } else {
        resultsCount.textContent = `Showing ${count} of ${total} reviewers`;
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';

            setTimeout(() => {
                entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);

            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

const observeCards = () => {
    document.querySelectorAll('.reviewer-card').forEach(card => {
        observer.observe(card);
    });
};

setTimeout(observeCards, 100);
