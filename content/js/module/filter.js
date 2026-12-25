window.filter = window.filter || {};

(function (flt) {
    function createButton(className, filter) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = className;
        button.textContent = filter.display;
        button.setAttribute('aria-pressed', 'false');
        return button;
    }

    function getTerms(value) {
        return String(value || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    }

    flt.addFilters = function (filters, searchBar) {
        if (!searchBar) return [];

        const buttons = [];

        function syncButtonStates() {
            const terms = new Set(getTerms(searchBar.value));
            buttons.forEach(({ button, filter }) => {
                button.setAttribute('aria-pressed', String(terms.has(filter.query.toLowerCase())));
            });
        }

        filters.forEach(filter => {
            const button = createButton('filter-cell', filter);

            button.addEventListener('click', () => {
                const query = filter.query.toLowerCase();
                const currentTerms = getTerms(searchBar.value);
                const isActive = currentTerms.includes(query);

                // Filters sharing a group are mutually exclusive (e.g. General/Boss/Yo-kai).
                const groupQueries = filter.group ? filters.filter(candidate => candidate.group === filter.group)
                    .map(candidate => candidate.query.toLowerCase())
                    : [query];

                const nextTerms = currentTerms.filter(term => !groupQueries.includes(term));
                if (!isActive) nextTerms.push(query);

                searchBar.value = nextTerms.join(' ');
                syncButtonStates();
                searchBar.dispatchEvent(new Event('input', { bubbles: true }));
            });

            buttons.push({ button, filter });
        });

        searchBar.addEventListener('input', syncButtonStates);
        syncButtonStates();
        return buttons.map(entry => entry.button);
    };
})(window.filter);
