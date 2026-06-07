document.addEventListener('DOMContentLoaded', () => {
    // --- Data ---
    const properties = [
        { id: 1, title: "Modern Glass Villa", location: "Beverly Hills, CA", price: 2150000, beds: 4, baths: 5, sqft: 4200, type: "Villa", date: "2026-06-05", grad: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)", saved: false },
        { id: 2, title: "Downtown Penthouse", location: "Manhattan, NY", price: 1850000, beds: 3, baths: 2, sqft: 2100, type: "Apartment", date: "2026-06-03", grad: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)", saved: true },
        { id: 3, title: "Suburban Family Home", location: "Austin, TX", price: 650000, beds: 4, baths: 3, sqft: 2800, type: "House", date: "2026-06-01", grad: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)", saved: false },
        { id: 4, title: "Oceanview Condo", location: "Miami, FL", price: 920000, beds: 2, baths: 2, sqft: 1450, type: "Apartment", date: "2026-06-06", grad: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)", saved: false },
        { id: 5, title: "Rustic Forest Cabin", location: "Portland, OR", price: 450000, beds: 2, baths: 1, sqft: 1200, type: "House", date: "2026-05-28", grad: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)", saved: false },
        { id: 6, title: "Luxury Estate", location: "Aspen, CO", price: 2450000, beds: 6, baths: 7, sqft: 6500, type: "Villa", date: "2026-06-07", grad: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", saved: true },
        { id: 7, title: "Minimalist Townhouse", location: "Seattle, WA", price: 780000, beds: 3, baths: 3, sqft: 1900, type: "House", date: "2026-06-04", grad: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)", saved: false },
        { id: 8, title: "Studio Loft", location: "Brooklyn, NY", price: 550000, beds: 1, baths: 1, sqft: 850, type: "Apartment", date: "2026-06-02", grad: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)", saved: false },
        { id: 9, title: "Mediterranean Villa", location: "San Diego, CA", price: 1650000, beds: 5, baths: 4, sqft: 3800, type: "Villa", date: "2026-05-30", grad: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)", saved: false },
        { id: 10, title: "Lakeside Retreat", location: "Lake Tahoe, NV", price: 1250000, beds: 3, baths: 2, sqft: 2200, type: "House", date: "2026-05-25", grad: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)", saved: false },
        { id: 11, title: "High-Rise Apartment", location: "Chicago, IL", price: 620000, beds: 2, baths: 2, sqft: 1100, type: "Apartment", date: "2026-06-06", grad: "linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)", saved: false },
        { id: 12, title: "Historic Brownstone", location: "Boston, MA", price: 1450000, beds: 4, baths: 3, sqft: 3100, type: "House", date: "2026-06-01", grad: "linear-gradient(135deg, #ffc3a0 0%, #ffafbd 100%)", saved: false }
    ];

    // --- State ---
    let state = {
        location: '',
        minPrice: 0,
        maxPrice: 2500000,
        beds: 'any',
        types: [],
        sort: 'newest'
    };

    // --- DOM Elements ---
    const grid = document.getElementById('propertyGrid');
    const resultsCount = document.getElementById('resultsCount');
    const emptyState = document.getElementById('emptyState');

    // Filters
    const locInput = document.getElementById('locationSearch');
    const sliderMin = document.getElementById('sliderMin');
    const sliderMax = document.getElementById('sliderMax');
    const sliderTrack = document.getElementById('sliderTrack');
    const priceDisplay = document.getElementById('priceDisplay');
    const bedBtns = document.querySelectorAll('#bedFilters .toggle-btn');
    const typeChips = document.querySelectorAll('#typeFilters .chip');

    // Controls
    const sortSelect = document.getElementById('sortSelect');
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    const clearBtn = document.getElementById('clearFiltersBtn');

    // --- Formatters ---
    const formatPrice = (num) => {
        if (num >= 2500000) return '$2.5M+';
        if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`;
        return `$${num.toLocaleString()}`;
    };

    // --- Render Logic ---
    const renderCards = () => {
        // 1. Filter
        let filtered = properties.filter(p => {
            const matchLoc = p.location.toLowerCase().includes(state.location) || p.title.toLowerCase().includes(state.location);
            const matchPrice = p.price >= state.minPrice && (state.maxPrice === 2500000 ? true : p.price <= state.maxPrice);

            let matchBeds = true;
            if (state.beds !== 'any') {
                if (state.beds === '4') matchBeds = p.beds >= 4;
                else matchBeds = p.beds === parseInt(state.beds);
            }

            const matchType = state.types.length === 0 || state.types.includes(p.type);

            return matchLoc && matchPrice && matchBeds && matchType;
        });

        // 2. Sort
        filtered.sort((a, b) => {
            if (state.sort === 'newest') return new Date(b.date) - new Date(a.date);
            if (state.sort === 'price-asc') return a.price - b.price;
            if (state.sort === 'price-desc') return b.price - a.price;
            return 0;
        });

        // 3. Update UI
        resultsCount.textContent = `${filtered.length} Properties Found`;

        if (filtered.length === 0) {
            grid.innerHTML = '';
            grid.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        grid.style.display = '';
        emptyState.style.display = 'none';

        const currentCards = Array.from(grid.children);
        const filteredIds = filtered.map(p => p.id.toString());

        // Remove cards not in filtered list
        currentCards.forEach(card => {
            if (!filteredIds.includes(card.dataset.id)) {
                card.classList.add('hide');
                setTimeout(() => card.remove(), 300);
            }
        });

        // Add or reorder cards
        filtered.forEach((p, index) => {
            let card = grid.querySelector(`[data-id="${p.id}"]`);

            if (!card) {
                card = document.createElement('div');
                card.className = 'property-card';
                card.dataset.id = p.id;
                card.style.order = index;

                // ADDED e.stopPropagation() here to prevent event bubbling
                card.innerHTML = `
                    <div class="card-img-wrapper">
                        <div class="badge">${p.type}</div>
                        <button class="save-btn ${p.saved ? 'saved' : ''}" onclick="toggleSave(event, this, ${p.id})" aria-label="Save Property">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="${p.saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                        </button>
                        <div class="card-img" style="background: ${p.grad};"></div>
                    </div>
                    <div class="card-content">
                        <div class="card-price">$${p.price.toLocaleString()}</div>
                        <div class="card-title">${p.title}</div>
                        <div class="card-location">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            ${p.location}
                        </div>
                        <div class="card-stats">
                            <div class="stat">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                                ${p.beds} Beds
                            </div>
                            <div class="stat">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12h20M2 18h20M7 6v6M17 6v6"></path><path d="M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2H5V6z"></path></svg>
                                ${p.baths} Baths
                            </div>
                            <div class="stat">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                                ${p.sqft.toLocaleString()} sqft
                            </div>
                        </div>
                    </div>
                `;
                grid.appendChild(card);

                requestAnimationFrame(() => {
                    card.classList.remove('hide');
                });
            } else {
                card.style.order = index;
            }
        });
    };

    // --- Global Functions (Event fix applied here) ---
    window.toggleSave = (event, btn, id) => {
        event.stopPropagation(); // Prevents click from bubbling to the parent card
        event.preventDefault();

        const property = properties.find(p => p.id === id);
        if (property) {
            property.saved = !property.saved;
            btn.classList.toggle('saved');
            const svg = btn.querySelector('svg');
            svg.setAttribute('fill', property.saved ? 'currentColor' : 'none');
        }
    };

    // --- Dual Slider Logic ---
    const minGap = 50000;

    const updateSliderUI = () => {
        let minVal = parseInt(sliderMin.value);
        let maxVal = parseInt(sliderMax.value);
        let maxLimit = parseInt(sliderMax.max);

        let percent1 = (minVal / maxLimit) * 100;
        let percent2 = (maxVal / maxLimit) * 100;
        sliderTrack.style.background = `linear-gradient(to right, var(--border) ${percent1}%, var(--accent) ${percent1}%, var(--accent) ${percent2}%, var(--border) ${percent2}%)`;

        priceDisplay.textContent = `${formatPrice(minVal)} - ${formatPrice(maxVal)}`;

        state.minPrice = minVal;
        state.maxPrice = maxVal;
        renderCards();
    };

    sliderMin.addEventListener('input', () => {
        if (parseInt(sliderMax.value) - parseInt(sliderMin.value) <= minGap) {
            sliderMin.value = parseInt(sliderMax.value) - minGap;
        }
        updateSliderUI();
    });

    sliderMax.addEventListener('input', () => {
        if (parseInt(sliderMax.value) - parseInt(sliderMin.value) <= minGap) {
            sliderMax.value = parseInt(sliderMin.value) + minGap;
        }
        updateSliderUI();
    });

    // --- Event Listeners ---
    locInput.addEventListener('input', (e) => {
        state.location = e.target.value.toLowerCase();
        renderCards();
    });

    bedBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            bedBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.beds = btn.dataset.beds;
            renderCards();
        });
    });

    typeChips.forEach(chip => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('active');
            const type = chip.dataset.type;
            if (state.types.includes(type)) {
                state.types = state.types.filter(t => t !== type);
            } else {
                state.types.push(type);
            }
            renderCards();
        });
    });

    sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderCards();
    });

    // View Toggles
    gridViewBtn.addEventListener('click', () => {
        gridViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
        grid.classList.remove('list-view');
    });

    listViewBtn.addEventListener('click', () => {
        listViewBtn.classList.add('active');
        gridViewBtn.classList.remove('active');
        grid.classList.add('list-view');
    });

    clearBtn.addEventListener('click', () => {
        state = { location: '', minPrice: 0, maxPrice: 2500000, beds: 'any', types: [], sort: 'newest' };

        locInput.value = '';
        sliderMin.value = 0;
        sliderMax.value = 2500000;
        sortSelect.value = 'newest';

        bedBtns.forEach(b => b.classList.remove('active'));
        document.querySelector('[data-beds="any"]').classList.add('active');

        typeChips.forEach(c => c.classList.remove('active'));

        updateSliderUI();
    });

    // Initialize
    updateSliderUI();
});