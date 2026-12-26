const darkMode = window.matchMedia('(prefers-color-scheme: dark)');

function updateTheme(event) {
    console.log(event.matches);
    document.documentElement.classList.toggle('dark-theme', event.matches);
}

updateTheme(darkMode);