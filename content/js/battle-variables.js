// exports: filter.js; battle-variable-db.js; battle-variable-desc-db.js

const battleVariableFilterList = [
    { display: 'Known', query: 'known', group: 'status' },
    { display: 'Unknown', query: 'unknown', group: 'status' },
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('battleVariablesContainer');
    const searchInput = document.getElementById('searchBar');
    const resultCount = document.getElementById('searchResultCount');
    const filterContainer = document.querySelector('.filter-tools');

    if (!container || !searchInput || !resultCount) {
        console.error('Battle variables UI elements were not found.');
        return;
    }

    container.setAttribute('role', 'table');
    container.setAttribute('aria-label', 'Battle variable list');

    function createCell(className, role = 'cell') {
        const cell = document.createElement('div');
        cell.className = className;
        cell.setAttribute('role', role);
        return cell;
    }

    function renderBattleVariables(filter = '') {
        const query = filter.trim().toLowerCase();

        const variables = Object.entries(battleVariables).map(([id, value], index) => {
            const hasExplanation = Object.prototype.hasOwnProperty.call(explanationList, id);
            const description = hasExplanation ? explanationList[id] : 'Unknown';
            const status = hasExplanation ? 'known' : 'unknown';
            return { index: index + 1, id, value, description, hasExplanation, status };
        });

        const filtered = variables.filter(variable => {
            const searchable = `${variable.index} ${variable.id} ${variable.value} ${variable.description}`.toLowerCase();
            const queryTerms = query.split(/\s+/).filter(Boolean);
            return queryTerms.every(term => {
                // Match status filters exactly: "known" is otherwise a substring of "unknown".
                if (term === 'known' || term === 'unknown') {
                    return variable.status === term;
                }
                return searchable.includes(term);
            });
        });

        container.replaceChildren();

        const header = document.createElement('div');
        header.className = 'battle-variable-header';
        header.setAttribute('role', 'row');
        ['Index', 'ID', 'Value', 'Description'].forEach(label => {
            const heading = createCell('', 'columnheader');
            heading.textContent = label;
            header.appendChild(heading);
        });
        container.appendChild(header);

        filtered.forEach(variable => {
            const row = document.createElement('div');
            row.className = `battle-variable-card ${variable.hasExplanation ? 'is-identified' : 'is-unidentified'}`;
            row.setAttribute('role', 'row');

            const index = createCell('variable-field variable-index-cell');
            const indexValue = document.createElement('span');
            indexValue.className = 'variable-index';
            indexValue.textContent = variable.index;
            index.appendChild(indexValue);

            const id = createCell('variable-field variable-id');
            const idValue = document.createElement('code');
            idValue.textContent = variable.id;
            id.appendChild(idValue);

            const value = createCell('variable-field variable-value-cell');
            const valueText = document.createElement('span');
            valueText.className = 'variable-value';
            valueText.textContent = variable.value;
            value.appendChild(valueText);

            const description = createCell('variable-explanation');
            const descriptionText = document.createElement('p');
            descriptionText.textContent = variable.description;
            description.appendChild(descriptionText);

            row.append(index, id, value, description);
            container.appendChild(row);
        });

        resultCount.textContent = `Showing ${filtered.length} out of ${variables.length}.`;
    }

    if (filterContainer) {
        const filterButtons = window.filter.addFilters(battleVariableFilterList, searchInput);
        filterButtons.forEach(button => filterContainer.appendChild(button));
    }

    searchInput.addEventListener('input', event => renderBattleVariables(event.target.value));
    renderBattleVariables();
}, { once: true });
