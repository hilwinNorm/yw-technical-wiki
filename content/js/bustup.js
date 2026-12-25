// exports: filter.js; chara-base-db.js; chara-yokai-base-db.js

const bustupType = {
    'c': "general",
    'x': "boss",
    'y': "yokai"
}

const filterList = [
    {"display": "General", "query": "general", "group": "type"},
    {"display": "Boss", "query": "boss", "group": "type"},
    {"display": "Yo-kai", "query": "yokai", "group": "type"},
]

const baseMapArray = [charaBase, charaYokaiBase];

const fileNamePrefixList = ['c', 'd', 'g', 'i', 'm', 'x', 'y', 't', 'r', 'z'];
const bustupPath = "./content/img/bustups/";

function generateGallery(filter = '') {
    const galleryContainer = document.getElementById('galleryContainer');
    const resultCount = document.getElementById('searchResultCount');

    if (!galleryContainer || !resultCount) {
        console.error('Bustup gallery UI elements were not found.');
        return;
    }

    const queryTerms = String(filter).trim().toLowerCase().split(/\s+/).filter(Boolean);
    let totalCount = 0;
    let visibleCount = 0;

    galleryContainer.replaceChildren();

    baseMapArray.forEach(base => {
        for (const key of Object.keys(base)) {
            const data = base[key];
            totalCount += 1;

            const prefixIndex = data.FileNamePrefix < 0 ? 1 : data.FileNamePrefix;
            const prefix = fileNamePrefixList[prefixIndex] || 'x';
            const num = String(data.FileNameNumber).padStart(3, '0');
            const variant = String(data.FileNameVariant * 10).padStart(3, '0');
            const fileName = `${prefix}${num}${variant}.png`;
            const name = data.Name?.TextString || 'Unknown';

            const searchableText = [
                name,
                key,
                data.BaseID,
                data.NameID,
                fileName,
                bustupType[prefix]
            ].filter(Boolean).join(' ').toLowerCase();

            if (!queryTerms.every(term => searchableText.includes(term))) {
                continue;
            }

            visibleCount += 1;

            const card = document.createElement('div');
            card.className = 'bustup-card';

            const img = document.createElement('img');
            img.src = `${bustupPath}${fileName}`;
            img.alt = `${name} bustup (${fileName})`;
            img.className = 'bustup-img';

            const info = document.createElement('div');
            info.className = 'bustup-info';
            info.textContent = `BaseID: ${data.BaseID || key}\nImage: ${fileName}\nName: ${name}`;
			
			img.onload = () => {card.append(img, info)};
            img.onerror = () => {card.append(info)};
            
			galleryContainer.appendChild(card);
        }
    });

    resultCount.textContent = `Showing ${visibleCount} of ${totalCount} bustups.`;

    if (visibleCount === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.className = 'gallery-empty';
        emptyMessage.textContent = 'No bustups match your search.';
        galleryContainer.appendChild(emptyMessage);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchBar');
    const galleryContainer = document.getElementById('galleryContainer');
    const resultCount = document.getElementById('searchResultCount');
    const filterContainer = document.querySelector('.filter-tools');

    if (!searchInput || !galleryContainer || !resultCount) {
        console.error('Bustup search or gallery elements were not found.');
        return;
    }

    if (filterContainer) {
        const filterButtons = window.filter.addFilters(filterList, searchInput);
        filterButtons.forEach(button => filterContainer.appendChild(button));
    }


    searchInput.addEventListener('input', event => {
        generateGallery(event.target.value);
    });

    generateGallery();
}, { once: true });
