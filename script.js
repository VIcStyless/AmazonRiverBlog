const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  primaryNav.classList.toggle('is-open', !isExpanded);
});

primaryNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    primaryNav.classList.remove('is-open');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const reviewForm = document.querySelector('#review-form');
const reviewList = document.querySelector('#review-list');
const reviewStatus = document.querySelector('#form-status');
const storageKey = 'amazonia-field-notes-reviews';

function readReviews() {
  try {
    const savedReviews = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(savedReviews)
      ? savedReviews.filter((review) => (
        review
        && typeof review.name === 'string'
        && typeof review.message === 'string'
      ))
      : [];
  } catch (error) {
    reviewStatus.textContent = 'Saved notes could not be loaded in this browser.';
    return [];
  }
}

function renderReviews(reviews) {
  reviewList.replaceChildren();
  reviews.slice(-3).reverse().forEach(({ name, message }) => {
    const card = document.createElement('article');
    card.className = 'review-note';
    const author = document.createElement('strong');
    author.textContent = name;
    const note = document.createElement('p');
    note.textContent = message;
    card.append(author, note);
    reviewList.append(card);
  });
}

renderReviews(readReviews());

reviewForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(reviewForm);
  const review = {
    name: String(formData.get('name')).trim(),
    message: String(formData.get('message')).trim(),
  };

  if (!review.name || !review.message) {
    reviewStatus.textContent = 'Please add your name and a note before submitting.';
    return;
  }

  const reviews = [...readReviews(), review].slice(-20);
  try {
    localStorage.setItem(storageKey, JSON.stringify(reviews));
  } catch (error) {
    reviewStatus.textContent = 'Your browser could not save this note. Check its storage settings and try again.';
    return;
  }

  renderReviews(reviews);
  reviewForm.reset();
  reviewStatus.textContent = 'Your note has been saved in this browser. Thank you for sharing.';
});
