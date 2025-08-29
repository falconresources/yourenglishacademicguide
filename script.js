// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const contentSections = document.querySelectorAll('.content-section');
    const moduleNavButtons = document.querySelectorAll('.module-nav-btn');
    const yearSections = document.querySelectorAll('.year-section');

    // Handle main navigation clicks
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            
            // Remove active class from all buttons and sections
            navButtons.forEach(btn => btn.classList.remove('active'));
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked button and corresponding section
            this.classList.add('active');
            document.getElementById(targetSection).classList.add('active');
            
            // Smooth scroll to top
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });

    // Handle module navigation clicks
    moduleNavButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetYear = this.getAttribute('data-year');
            
            // Remove active class from all module nav buttons
            moduleNavButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show/hide year sections
            yearSections.forEach(section => {
                section.classList.remove('active');
                if (targetYear === 'all') {
                    section.classList.add('active');
                } else if (section.getAttribute('data-year') === targetYear) {
                    section.classList.add('active');
                }
            });
            
            // Smooth scroll to modules section
            document.getElementById('modules').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Handle explore button clicks
    const exploreButtons = document.querySelectorAll('.explore-btn');
    exploreButtons.forEach(button => {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // Switch to modules section
            navButtons.forEach(btn => btn.classList.remove('active'));
            contentSections.forEach(section => section.classList.remove('active'));
            
            document.querySelector('[data-section="modules"]').classList.add('active');
            document.getElementById('modules').classList.add('active');
            
            // Filter modules based on target
            if (target === 'license') {
                // Show L1, L2, L3
                moduleNavButtons.forEach(btn => btn.classList.remove('active'));
                document.querySelector('[data-year="l1"]').classList.add('active');
                
                yearSections.forEach(section => {
                    section.classList.remove('active');
                    const year = section.getAttribute('data-year');
                    if (year === 'l1' || year === 'l2' || year === 'l3') {
                        section.classList.add('active');
                    }
                });
            } else if (target === 'master') {
                // Show Master programs
                moduleNavButtons.forEach(btn => btn.classList.remove('active'));
                document.querySelector('[data-year="m1-lit"]').classList.add('active');
                
                yearSections.forEach(section => {
                    section.classList.remove('active');
                    const year = section.getAttribute('data-year');
                    if (year.startsWith('m1-') || year.startsWith('m2-')) {
                        section.classList.add('active');
                    }
                });
            }
            
            // Smooth scroll to modules
            setTimeout(() => {
                document.getElementById('modules').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 100);
        });
    });

    // Initialize - show all years by default
    yearSections.forEach(section => {
        section.classList.add('active');
    });
});

// Add interactive animations and effects
function addInteractiveEffects() {
    // Parallax effect for title
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const title = document.querySelector('.main-title');
        if (title) {
            title.style.transform = `translateY(${scrolled * 0.05}px)`;
        }
    });

    // Add stagger animation for module cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = entry.target.querySelectorAll('.module-card, .library-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe all year sections and library sections
    document.querySelectorAll('.year-section, .library-sections').forEach(section => {
        observer.observe(section);
    });

    // Initialize cards as hidden
    document.querySelectorAll('.module-card, .library-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.4s ease';
    });

    // Add typing effect to section titles
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Apply typing effect when sections become visible
    const titleObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.typed) {
                const originalText = entry.target.textContent;
                typeWriter(entry.target, originalText, 30);
                entry.target.dataset.typed = 'true';
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.year-title').forEach(title => {
        titleObserver.observe(title);
    });
}

// Search functionality for modules
function addSearchFunctionality() {
    // Create search input if it doesn't exist
    const moduleNav = document.querySelector('.module-nav');
    if (moduleNav && !document.querySelector('.module-search')) {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <input type="text" class="module-search" placeholder="Search modules..." />
            <button class="search-clear">×</button>
        `;
        moduleNav.appendChild(searchContainer);

        const searchInput = searchContainer.querySelector('.module-search');
        const clearButton = searchContainer.querySelector('.search-clear');

        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const moduleCards = document.querySelectorAll('.module-card');
            
            moduleCards.forEach(card => {
                const title = card.querySelector('h4').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                } else {
                    card.style.display = searchTerm ? 'none' : 'block';
                }
            });
        });

        clearButton.addEventListener('click', function() {
            searchInput.value = '';
            document.querySelectorAll('.module-card').forEach(card => {
                card.style.display = 'block';
                card.style.opacity = '1';
            });
        });
    }
}

// Theme Toggle Functionality
function addThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    const themeText = themeToggle.querySelector('.theme-text');
    const body = document.body;

    // Check for saved theme preference or default to dark
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    if (currentTheme === 'light') {
        body.classList.add('light-theme');
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Dark Mode';
    }

    themeToggle.addEventListener('click', function() {
        body.classList.toggle('light-theme');
        
        if (body.classList.contains('light-theme')) {
            themeIcon.textContent = '☀️';
            themeText.textContent = 'Dark Mode';
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.textContent = '🌙';
            themeText.textContent = 'Light Mode';
            localStorage.setItem('theme', 'dark');
        }
    });
}

// Initialize all effects
addInteractiveEffects();
addSearchFunctionality();
addThemeToggle();
