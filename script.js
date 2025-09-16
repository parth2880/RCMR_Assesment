// Get the right panel element
const rightPanel = document.getElementById('rightPanel');

// Create expand/collapse button
const toggleExpand = document.createElement('button');
toggleExpand.id = 'toggleExpand';
toggleExpand.className = 'btn btn-small';
toggleExpand.setAttribute('aria-label', 'Expand');

// Add chevron icon to button
const chevronIcon = document.createElement('iconify-icon');
chevronIcon.id = 'chevronIcon';
chevronIcon.setAttribute('icon', 'mdi:chevron-right');
chevronIcon.setAttribute('width', '20');
chevronIcon.setAttribute('height', '20');
chevronIcon.className = 'chevron-icon';
toggleExpand.appendChild(chevronIcon);

// State variables
let isExpanded = false;
let activeKey = 'dashboard';
let currentTheme = localStorage.getItem('theme') || 'dark';

// Theme management functions
function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

function toggleTheme() {
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

function initTheme() {
    setTheme(currentTheme);
}

// Icon sets for different sections
const ICON_SETS = {
    dashboard: [
        { label: 'Board', icon: 'mdi:view-dashboard-outline' },
        { label: 'Search', icon: 'mdi:magnify' },
        { label: 'Eye', icon: 'mdi:eye-outline' },
        { label: 'Grid', icon: 'mdi:view-grid-outline' },
        { label: 'Bars', icon: 'mdi:chart-box-outline' },
        { label: 'Chart', icon: 'mdi:chart-line-variant' },
        { label: 'Notes', icon: 'mdi:clipboard-text-outline' },
        { label: 'Star', icon: 'mdi:star-outline' },
        { label: 'Doc', icon: 'mdi:note-text-outline' },
        { label: 'Wave', icon: 'mdi:waveform' }
    ],
    tasks: [
        { label: 'Inbox', icon: 'mdi:inbox-outline' },
        { label: 'Today', icon: 'mdi:calendar-today' },
        { label: 'Upcoming', icon: 'mdi:calendar-arrow-right' },
        { label: 'Completed', icon: 'mdi:check-circle-outline' },
        { label: 'Flagged', icon: 'mdi:flag-outline' }
    ]
};

// Render collapsed sidebar view
function renderCollapsed() {
    rightPanel.className = 'right-panel collapsed no-scrollbar';
    rightPanel.innerHTML = '';
    rightPanel.appendChild(toggleExpand);

    // Create icon list for collapsed view
    const iconList = document.createElement('div');
    iconList.className = 'collapsed-icons';
    const items = ICON_SETS[activeKey] || [];
    iconList.innerHTML = items.map(i => {
        const icon = `<iconify-icon width="20" height="20" icon="${i.icon}" class="btn-icon"></iconify-icon>`;
        return `<button class="btn" aria-label="${i.label}">${icon}</button>`;
    }).join('');
    rightPanel.appendChild(iconList);

    // Add spacer at bottom
    const spacer = document.createElement('div');
    spacer.className = 'collapsed-spacer';
    rightPanel.appendChild(spacer);

    chevronIcon.classList.remove('rotated');
}

// Build sticky header with title and search
function buildStickyHeader(titleText) {
    const sticky = document.createElement('div');
    sticky.className = 'sticky-header';

    // Header section
    const header = document.createElement('div');
    header.className = 'header';
    const title = document.createElement('h2');
    title.className = 'title';
    title.textContent = titleText;
    header.appendChild(title);
    header.appendChild(toggleExpand);
    sticky.appendChild(header);

    // Search section
    const search = document.createElement('div');
    search.className = 'search-container';
    search.innerHTML = `
        <div class="search-input">
            <iconify-icon width="20" height="20" icon="mdi:magnify" class="search-icon"></iconify-icon>
            <input type="text" placeholder="Search..." class="search-field">
        </div>`;
    sticky.appendChild(search);

    // Divider
    const divider = document.createElement('div');
    divider.className = 'header-divider';
    sticky.appendChild(divider);

    return sticky;
}

function renderExpandedDashboard() {
    rightPanel.className = 'right-panel expanded no-scrollbar';
    rightPanel.innerHTML = '';

    rightPanel.appendChild(buildStickyHeader('Dashboard'));

    const sections = [
        {
            heading: 'Dashboard Types', items: [
                { label: 'Overview', icon: 'mdi:eye-outline' },
                {
                    label: 'Executive Summary', icon: 'mdi:clipboard-text-outline', children: [
                        { label: 'Revenue Overview' },
                        { label: 'Key Performance Indicators' },
                        { label: 'Strategic Goals Progress' },
                        { label: 'Department Highlights' },
                    ]
                },
                {
                    label: 'Operations Dashboard', icon: 'mdi:chart-box-outline', children: [
                        { label: 'Production Metrics' },
                        { label: 'Process Efficiency' },
                        { label: 'Resource Utilization' },
                    ]
                },
                {
                    label: 'Financial Dashboard', icon: 'mdi:chart-line-variant', children: [
                        { label: 'Revenue Streams' },
                        { label: 'Expense Breakdown' },
                        { label: 'Cash Flow' },
                    ]
                },
            ]
        },
        {
            heading: 'Report Summaries', items: [
                {
                    label: 'Weekly Reports', icon: 'mdi:clipboard-list-outline', children: [
                        { label: 'Team Updates' },
                        { label: 'Risk Highlights' },
                    ]
                },
                {
                    label: 'Monthly Insights', icon: 'mdi:star-outline', children: [
                        { label: 'KPI Trends' },
                        { label: 'Anomalies' },
                    ]
                },
                {
                    label: 'Quarterly Analysis', icon: 'mdi:eye-outline', children: [
                        { label: 'Q1' }, { label: 'Q2' }, { label: 'Q3' }, { label: 'Q4' }
                    ]
                },
            ]
        },
        {
            heading: 'Business Intelligence', items: [
                {
                    label: 'Performance Metrics', icon: 'mdi:chart-timeline-variant', children: [
                        { label: 'Operational KPIs' },
                        { label: 'Customer KPIs' },
                    ]
                },
                {
                    label: 'Predictive Analytics', icon: 'mdi:chart-areaspline', children: [
                        { label: 'Forecast Models' },
                        { label: 'What-if Scenarios' },
                    ]
                },
            ]
        },
    ];

    sections.forEach(section => {
        const wrap = document.createElement('div');
        wrap.className = 'section';
        wrap.innerHTML = `<div class="section-title">${section.heading}</div>`;
        const list = document.createElement('div');
        list.className = 'section-list';
        section.items.forEach((it, idx) => {
            const hasChildren = Array.isArray(it.children) && it.children.length > 0;
            const row = document.createElement(hasChildren ? 'div' : 'button');
            row.className = 'section-item';
            if (section.heading === 'Dashboard Types' && idx === 0) row.classList.add('active');

            row.innerHTML = `<iconify-icon width="20" height="20" icon="${it.icon}" class="section-item-icon"></iconify-icon><span class="section-item-text">${it.label}</span>` + (hasChildren ? `<iconify-icon width="20" height="20" icon="mdi:chevron-down" class="accordion-chevron"></iconify-icon>` : '');

            if (hasChildren) {
                row.classList.add('accordion-btn');
                const childWrap = document.createElement('div');
                childWrap.className = 'accordion-children';
                it.children.forEach(child => {
                    const btn = document.createElement('button');
                    btn.className = 'accordion-child';
                    btn.textContent = child.label;
                    childWrap.appendChild(btn);
                });
                const block = document.createElement('div');
                block.appendChild(row);
                block.appendChild(childWrap);
                list.appendChild(block);
            } else {
                list.appendChild(row);
            }
        });
        wrap.appendChild(list);
        rightPanel.appendChild(wrap);
    });

    chevronIcon.classList.add('rotated');

    rightPanel.querySelectorAll('.accordion-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const container = btn.parentElement?.querySelector('.accordion-children');
            const chev = btn.querySelector('.accordion-chevron');
            if (container && chev) {
                const isCurrentlyHidden = !container.classList.contains('visible');
                container.classList.toggle('visible');
                chev.classList.toggle('rotated', !isCurrentlyHidden);
            }
        });
    });
}

function renderExpandedTasks() {
    rightPanel.className = 'right-panel expanded no-scrollbar';
    rightPanel.innerHTML = '';

    rightPanel.appendChild(buildStickyHeader('Tasks'));

    const sections = [
        {
            heading: 'Quick Actions', items: [
                { label: 'New task', icon: 'mdi:plus' },
                { label: 'Filter tasks', icon: 'mdi:filter-outline' },
            ]
        },
        {
            heading: 'My Tasks', items: [
                {
                    label: 'Due today', icon: 'mdi:clock-outline', children: [
                        { label: 'Review design mockups' },
                        { label: 'Update documentation' },
                        { label: 'Test new feature' },
                    ]
                },
                {
                    label: 'In progress', icon: 'mdi:progress-clock', children: [
                        { label: 'Implement user auth' },
                        { label: 'Database migration' },
                    ]
                },
                {
                    label: 'Completed', icon: 'mdi:check-circle-outline', children: [
                        { label: 'Fix build warnings' },
                        { label: 'Team sync' },
                    ]
                },
            ]
        },
        {
            heading: 'Other', items: [
                {
                    label: 'Priority tasks', icon: 'mdi:flag-outline', children: [
                        { label: 'Q3 roadmap' },
                    ]
                },
                {
                    label: 'Archived', icon: 'mdi:archive-outline', children: [
                        { label: 'Old sprint items' },
                    ]
                },
            ]
        },
    ];

    sections.forEach(section => {
        const wrap = document.createElement('div');
        wrap.className = 'section';
        wrap.innerHTML = `<div class="section-title">${section.heading}</div>`;
        const list = document.createElement('div');
        list.className = 'section-list';
        section.items.forEach(it => {
            const hasChildren = Array.isArray(it.children) && it.children.length > 0;
            const row = document.createElement(hasChildren ? 'div' : 'button');
            row.className = 'section-item';
            row.innerHTML = `<iconify-icon width="20" height="20" icon="${it.icon}" class="section-item-icon"></iconify-icon><span class="section-item-text">${it.label}</span>` + (hasChildren ? `<iconify-icon width="20" height="20" icon="mdi:chevron-down" class="accordion-chevron"></iconify-icon>` : '');

            if (hasChildren) {
                row.classList.add('accordion-btn');
                const childWrap = document.createElement('div');
                childWrap.className = 'accordion-children';
                it.children.forEach(child => {
                    const btn = document.createElement('button');
                    btn.className = 'accordion-child';
                    btn.textContent = child.label;
                    childWrap.appendChild(btn);
                });
                const block = document.createElement('div');
                block.appendChild(row);
                block.appendChild(childWrap);
                list.appendChild(block);
            } else {
                list.appendChild(row);
            }
        });
        wrap.appendChild(list);
        rightPanel.appendChild(wrap);
    });

    chevronIcon.classList.add('rotated');

    rightPanel.querySelectorAll('.accordion-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const container = btn.parentElement?.querySelector('.accordion-children');
            const chev = btn.querySelector('.accordion-chevron');
            if (container && chev) {
                const isCurrentlyHidden = !container.classList.contains('visible');
                container.classList.toggle('visible');
                chev.classList.toggle('rotated', !isCurrentlyHidden);
            }
        });
    });
}

function render() {
    if (!isExpanded) {
        renderCollapsed();
    } else if (activeKey === 'dashboard') {
        renderExpandedDashboard();
    } else {
        renderExpandedTasks();
    }
}

toggleExpand.addEventListener('click', () => {
    isExpanded = !isExpanded;
    render();
});

document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        btn.classList.add('active');

        activeKey = btn.getAttribute('data-key') || 'dashboard';
        render();
    });
});

document.querySelector('.theme-switcher').addEventListener('click', toggleTheme);

initTheme();
render();