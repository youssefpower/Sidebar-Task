const sidebar = document.querySelector('.sidebar');
const toggleBtn = document.querySelector('.toggle');
const darkToggleBtn = document.querySelector('.darkMood');
const darkIcon = darkToggleBtn.querySelector('i');
const darkText = darkToggleBtn.querySelector('span');

toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
});

darkToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        darkIcon.classList.remove('fa-moon');
        darkIcon.classList.add('fa-sun');
        darkText.textContent = 'light mood';
    } else {
        darkIcon.classList.remove('fa-sun');
        darkIcon.classList.add('fa-moon');
        darkText.textContent = 'dark mood';
    }
});

