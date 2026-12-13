const profileBtn = document.getElementById('profileBtn');
const profileDropdown = document.getElementById('profileDropdown');
const menuRepositoriesLink = document.getElementById('menuRepositoriesLink');
const ghLogoHome = document.getElementById('ghLogoHome');
const dashboardView = document.getElementById('dashboardView');
const repositoriesView = document.getElementById('repositoriesView');
const topbarUsername = document.getElementById('topbarUsername');
const repoFilterInput = document.getElementById('repoFilterInput');
const repoRows = document.querySelectorAll('.repo-row');

// Toggle popup when clicking the profile avatar
profileBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  profileDropdown.classList.toggle('open');
});

// Switch from menu to Repositories page
menuRepositoriesLink.addEventListener('click', (event) => {
  event.preventDefault();
  profileDropdown.classList.remove('open');
  dashboardView.classList.add('view-hidden');
  repositoriesView.classList.remove('view-hidden');
  topbarUsername.textContent = 'Baraka-bleez';
});

// Return to Dashboard when clicking the GitHub logo
ghLogoHome.addEventListener('click', (event) => {
  event.preventDefault();
  repositoriesView.classList.add('view-hidden');
  dashboardView.classList.remove('view-hidden');
  topbarUsername.textContent = 'Dashboard';
});

// Close popup when clicking anywhere outside of it
document.addEventListener('click', (event) => {
  if (!profileDropdown.contains(event.target) && !profileBtn.contains(event.target)) {
    profileDropdown.classList.remove('open');
  }
});

// Live search (fixed .value and .style.display)
if (repoFilterInput) {
  repoFilterInput.addEventListener('input', () => {
    const query = repoFilterInput.value.trim().toLowerCase();
    repoRows.forEach((row) => {
      const repoName = row.dataset.name || '';
      row.style.display = repoName.includes(query) ? 'flex' : 'none';
    });
  });
}

// Close popup when pressing Escape
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    profileDropdown.classList.remove('open');
  }
});