
const navTab = document.getElementById('nav-tab');

document.addEventListener("DOMContentLoaded", () => {
    if (navTab) {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navHtml = `
            <div class="main-tabs">
                <div class="nav-links">
                    <a class="nav-button" href="./index.html" ${currentPage === 'index.html' ? 'aria-current="page"' : ''}>Bustups</a>
                    <a class="nav-button" href="./battle-variables.html" ${currentPage === 'battle-variables.html' ? 'aria-current="page"' : ''}>Battle variables</a>
                    <a class="nav-button" href="./ctrpf.html" ${currentPage === 'ctrpf.html' ? 'aria-current="page"' : ''}>CTRPF Guides</a>
                </div>
            </div>
        `;

        navTab.insertAdjacentHTML('beforeend', navHtml);
    }
});