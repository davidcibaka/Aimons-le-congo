/**
 * AIMONS LE CONGO - Script JavaScript
 * Ce fichier contient toutes les fonctionnalites interactives du site
 */

// ===========================================
// 1. MENU MOBILE (Navigation Responsive)
// ===========================================

/**
 * Fonction pour creer et gerer le menu hamburger sur mobile
 */
function initMobileMenu() {
    const nav = document.querySelector('nav');
    const navLinks = nav.querySelectorAll('a');
    
    // Creer le bouton hamburger
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.setAttribute('aria-label', 'Ouvrir le menu');
    hamburger.innerHTML = `
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
    `;
    
    // Inserer le bouton au debut de la nav
    nav.insertBefore(hamburger, nav.firstChild);
    
    // Gerer le clic sur le hamburger
    hamburger.addEventListener('click', function() {
        nav.classList.toggle('nav-open');
        hamburger.classList.toggle('active');
        
        // Mettre a jour l'accessibilite
        const isOpen = nav.classList.contains('nav-open');
        hamburger.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
        hamburger.setAttribute('aria-expanded', isOpen);
    });
    
    // Fermer le menu quand on clique sur un lien
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            nav.classList.remove('nav-open');
            hamburger.classList.remove('active');
        });
    });
}


// ===========================================
// 2. ANIMATION AU DEFILEMENT (Scroll Reveal)
// ===========================================

/**
 * Fonction pour animer les elements quand ils apparaissent a l'ecran
 */
function initScrollReveal() {
    // Selectionner tous les elements a animer
    const elementsToReveal = document.querySelectorAll(
        '.carte, .carte-animal, .carte-apercu, .carte-outil, .carte-tech, ' +
        '.info-box, .boite-protection, .message-sensibilisation, .section-intro'
    );
    
    // Ajouter la classe pour l'animation initiale
    elementsToReveal.forEach(function(element) {
        element.classList.add('reveal');
    });
    
    // Fonction pour verifier si un element est visible
    function checkVisibility() {
        elementsToReveal.forEach(function(element) {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            // Si l'element est visible (avec une marge de 100px)
            if (elementTop < windowHeight - 100) {
                element.classList.add('revealed');
            }
        });
    }
    
    // Verifier au chargement et au defilement
    checkVisibility();
    window.addEventListener('scroll', checkVisibility);
}


// ===========================================
// 3. BOUTON RETOUR EN HAUT
// ===========================================

/**
 * Fonction pour creer un bouton de retour en haut de page
 */
function initBackToTop() {
    // Creer le bouton
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Retour en haut de page');
    backToTopBtn.innerHTML = '&#8679;'; // Fleche vers le haut
    backToTopBtn.title = 'Retour en haut';
    
    // Ajouter le bouton au body
    document.body.appendChild(backToTopBtn);
    
    // Afficher/masquer le bouton selon le defilement
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Action au clic - retour en haut avec animation
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// ===========================================
// 4. MODE SOMBRE (Dark Mode)
// ===========================================

/**
 * Fonction pour gerer le mode sombre
 */
function initDarkMode() {
    // Creer le bouton toggle
    const darkModeToggle = document.createElement('button');
    darkModeToggle.className = 'dark-mode-toggle';
    darkModeToggle.setAttribute('aria-label', 'Activer le mode sombre');
    darkModeToggle.innerHTML = '&#9790;'; // Symbole lune
    darkModeToggle.title = 'Mode sombre';
    
    // Ajouter le bouton au body
    document.body.appendChild(darkModeToggle);
    
    // Verifier si le mode sombre etait active precedemment
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '&#9728;'; // Symbole soleil
        darkModeToggle.title = 'Mode clair';
    }
    
    // Action au clic
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        const isDark = document.body.classList.contains('dark-mode');
        
        // Mettre a jour l'icone et le titre
        darkModeToggle.innerHTML = isDark ? '&#9728;' : '&#9790;';
        darkModeToggle.title = isDark ? 'Mode clair' : 'Mode sombre';
        darkModeToggle.setAttribute('aria-label', isDark ? 'Activer le mode clair' : 'Activer le mode sombre');
        
        // Sauvegarder la preference
        localStorage.setItem('darkMode', isDark);
    });
}


// ===========================================
// 5. COMPTEUR ANIME (Pour les statistiques)
// ===========================================

/**
 * Fonction pour animer les compteurs numeriques
 */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(function(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 secondes
        const step = target / (duration / 16); // 60 FPS
        let current = 0;
        
        function updateCounter() {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        }
        
        // Observer pour declencher l'animation quand visible
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}


// ===========================================
// 6. GALERIE D'IMAGES (Lightbox simple)
// ===========================================

/**
 * Fonction pour creer une lightbox pour les images
 */
function initLightbox() {
    // Creer le conteneur lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Fermer">&times;</button>
        <img class="lightbox-image" src="" alt="">
        <p class="lightbox-caption"></p>
    `;
    document.body.appendChild(lightbox);
    
    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    
    // Ajouter le comportement aux images avec la classe 'zoomable'
    const zoomableImages = document.querySelectorAll('img.zoomable');
    
    zoomableImages.forEach(function(img) {
        img.style.cursor = 'zoom-in';
        
        img.addEventListener('click', function() {
            lightboxImage.src = img.src;
            lightboxCaption.textContent = img.alt || '';
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Fermer la lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Fermer avec Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}


// ===========================================
// 7. ACCORDEON (FAQ / Sections pliables)
// ===========================================

/**
 * Fonction pour gerer les accordeons
 */
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(function(header) {
        header.addEventListener('click', function() {
            const accordionItem = header.parentElement;
            const content = header.nextElementSibling;
            const isOpen = accordionItem.classList.contains('active');
            
            // Fermer tous les autres accordeons (optionnel)
            // accordionHeaders.forEach(h => {
            //     h.parentElement.classList.remove('active');
            // });
            
            // Toggle l'accordeon actuel
            if (isOpen) {
                accordionItem.classList.remove('active');
                content.style.maxHeight = null;
            } else {
                accordionItem.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}


// ===========================================
// 8. QUIZ INTERACTIF
// ===========================================

/**
 * Fonction pour gerer le quiz sur le Congo
 */
function initQuiz() {
    const quizContainer = document.getElementById('quiz-container');
    
    if (!quizContainer) return;
    
    // Questions du quiz
    const questions = [
        {
            question: "Quel animal est endemique de la RD Congo ?",
            options: ["Le lion", "L'okapi", "L'elephant", "Le gorille"],
            correct: 1
        },
        {
            question: "Quel est le plus ancien parc national d'Afrique ?",
            options: ["Garamba", "Salonga", "Virunga", "Kahuzi-Biega"],
            correct: 2
        },
        {
            question: "Quelle est la plus grande reserve de foret tropicale d'Afrique ?",
            options: ["Parc de Virunga", "Parc de la Salonga", "Parc de Garamba", "Parc de Kahuzi-Biega"],
            correct: 1
        },
        {
            question: "Quel animal est aussi appele 'chimpanze pygmee' ?",
            options: ["Le gorille", "L'okapi", "Le bonobo", "Le paon du Congo"],
            correct: 2
        },
        {
            question: "En quelle annee le Parc des Virunga a-t-il ete cree ?",
            options: ["1938", "1970", "1925", "1950"],
            correct: 2
        }
    ];
    
    let currentQuestion = 0;
    let score = 0;
    
    // Generer le HTML du quiz
    function renderQuestion() {
        const q = questions[currentQuestion];
        
        let optionsHtml = '';
        q.options.forEach(function(option, index) {
            optionsHtml += `
                <button class="quiz-option" data-index="${index}">
                    ${option}
                </button>
            `;
        });
        
        quizContainer.innerHTML = `
            <div class="quiz-progress">
                Question ${currentQuestion + 1} / ${questions.length}
            </div>
            <h3 class="quiz-question">${q.question}</h3>
            <div class="quiz-options">
                ${optionsHtml}
            </div>
            <div class="quiz-feedback"></div>
        `;
        
        // Ajouter les evenements aux options
        const options = quizContainer.querySelectorAll('.quiz-option');
        options.forEach(function(option) {
            option.addEventListener('click', function() {
                checkAnswer(parseInt(option.getAttribute('data-index')));
            });
        });
    }
    
    // Verifier la reponse
    function checkAnswer(selectedIndex) {
        const q = questions[currentQuestion];
        const feedback = quizContainer.querySelector('.quiz-feedback');
        const options = quizContainer.querySelectorAll('.quiz-option');
        
        // Desactiver les options
        options.forEach(function(opt, idx) {
            opt.disabled = true;
            if (idx === q.correct) {
                opt.classList.add('correct');
            } else if (idx === selectedIndex) {
                opt.classList.add('incorrect');
            }
        });
        
        if (selectedIndex === q.correct) {
            score++;
            feedback.innerHTML = '<p class="feedback-correct">Bonne reponse !</p>';
        } else {
            feedback.innerHTML = `<p class="feedback-incorrect">Mauvaise reponse. La bonne reponse etait : ${q.options[q.correct]}</p>`;
        }
        
        // Bouton suivant
        setTimeout(function() {
            if (currentQuestion < questions.length - 1) {
                feedback.innerHTML += '<button class="quiz-next">Question suivante</button>';
                feedback.querySelector('.quiz-next').addEventListener('click', function() {
                    currentQuestion++;
                    renderQuestion();
                });
            } else {
                showResults();
            }
        }, 1000);
    }
    
    // Afficher les resultats
    function showResults() {
        const percentage = Math.round((score / questions.length) * 100);
        let message = '';
        
        if (percentage === 100) {
            message = 'Excellent ! Vous etes un expert du Congo !';
        } else if (percentage >= 80) {
            message = 'Tres bien ! Vous connaissez bien le Congo !';
        } else if (percentage >= 60) {
            message = 'Bien ! Continuez a apprendre sur le Congo !';
        } else {
            message = 'Continuez a explorer notre site pour en apprendre plus !';
        }
        
        quizContainer.innerHTML = `
            <div class="quiz-results">
                <h3>Quiz termine !</h3>
                <div class="quiz-score">
                    <span class="score-number">${score}</span> / ${questions.length}
                </div>
                <p class="score-percentage">${percentage}% de bonnes reponses</p>
                <p class="score-message">${message}</p>
                <button class="quiz-restart">Recommencer le quiz</button>
            </div>
        `;
        
        quizContainer.querySelector('.quiz-restart').addEventListener('click', function() {
            currentQuestion = 0;
            score = 0;
            renderQuestion();
        });
    }
    
    // Demarrer le quiz
    renderQuestion();
}


// ===========================================
// 9. ANIMATION DU HEADER AU SCROLL
// ===========================================

/**
 * Fonction pour reduire le header au scroll
 */
function initStickyHeader() {
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });
}


// ===========================================
// 10. TOOLTIP (Info-bulles)
// ===========================================

/**
 * Fonction pour gerer les tooltips
 */
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(function(element) {
        // Creer le tooltip
        const tooltip = document.createElement('span');
        tooltip.className = 'tooltip';
        tooltip.textContent = element.getAttribute('data-tooltip');
        element.appendChild(tooltip);
        element.style.position = 'relative';
    });
}


// ===========================================
// 11. RECHERCHE DANS LE CONTENU
// ===========================================

/**
 * Fonction pour la recherche dans le contenu de la page
 */
function initSearch() {
    const searchContainer = document.getElementById('search-container');
    
    if (!searchContainer) return;
    
    searchContainer.innerHTML = `
        <div class="search-box">
            <input type="text" id="search-input" placeholder="Rechercher dans cette page..." aria-label="Rechercher">
            <button id="search-btn" aria-label="Lancer la recherche">Rechercher</button>
            <button id="clear-search" aria-label="Effacer la recherche" style="display: none;">Effacer</button>
        </div>
        <div id="search-results"></div>
    `;
    
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const clearBtn = document.getElementById('clear-search');
    const resultsDiv = document.getElementById('search-results');
    
    function performSearch() {
        const query = searchInput.value.trim().toLowerCase();
        
        if (query.length < 2) {
            resultsDiv.innerHTML = '<p>Veuillez entrer au moins 2 caracteres.</p>';
            return;
        }
        
        // Supprimer les anciennes surbrillances
        document.querySelectorAll('.search-highlight').forEach(function(el) {
            const parent = el.parentNode;
            parent.replaceChild(document.createTextNode(el.textContent), el);
            parent.normalize();
        });
        
        // Rechercher dans le contenu principal
        const mainContent = document.querySelector('main');
        const textNodes = [];
        const walker = document.createTreeWalker(mainContent, NodeFilter.SHOW_TEXT, null, false);
        
        let count = 0;
        while (walker.nextNode()) {
            const node = walker.currentNode;
            const text = node.textContent.toLowerCase();
            
            if (text.includes(query)) {
                // Mettre en surbrillance
                const regex = new RegExp(`(${query})`, 'gi');
                const span = document.createElement('span');
                span.innerHTML = node.textContent.replace(regex, '<mark class="search-highlight">$1</mark>');
                node.parentNode.replaceChild(span, node);
                count++;
            }
        }
        
        resultsDiv.innerHTML = `<p>${count} resultat(s) trouve(s) pour "${query}"</p>`;
        clearBtn.style.display = 'inline-block';
        
        // Defiler vers le premier resultat
        const firstHighlight = document.querySelector('.search-highlight');
        if (firstHighlight) {
            firstHighlight.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    clearBtn.addEventListener('click', function() {
        document.querySelectorAll('.search-highlight').forEach(function(el) {
            const parent = el.parentNode;
            parent.replaceChild(document.createTextNode(el.textContent), el);
            parent.normalize();
        });
        searchInput.value = '';
        resultsDiv.innerHTML = '';
        clearBtn.style.display = 'none';
    });
}


// ===========================================
// 12. ANIMATION DE TEXTE (Typewriter)
// ===========================================

/**
 * Fonction pour l'effet machine a ecrire
 */
function initTypewriter() {
    const typewriterElements = document.querySelectorAll('.typewriter');
    
    typewriterElements.forEach(function(element) {
        const text = element.textContent;
        element.textContent = '';
        element.style.visibility = 'visible';
        
        let index = 0;
        
        function type() {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, 50);
            }
        }
        
        // Observer pour declencher l'animation quand visible
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    type();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(element);
    });
}


// ===========================================
// 13. AFFICHAGE DE LA DATE ET HEURE
// ===========================================

/**
 * Fonction pour afficher la date et l'heure actuelles
 */
function initDateTime() {
    const dateTimeContainer = document.getElementById('datetime');
    
    if (!dateTimeContainer) return;
    
    function updateDateTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        dateTimeContainer.textContent = now.toLocaleDateString('fr-FR', options);
    }
    
    updateDateTime();
    setInterval(updateDateTime, 1000);
}


// ===========================================
// INITIALISATION AU CHARGEMENT DE LA PAGE
// ===========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialiser toutes les fonctionnalites
    initMobileMenu();
    initScrollReveal();
    initBackToTop();
    initDarkMode();
    initCounters();
    initLightbox();
    initAccordion();
    initQuiz();
    initStickyHeader();
    initTooltips();
    initSearch();
    initTypewriter();
    initDateTime();
    
    // Message dans la console
    console.log('AIMONS LE CONGO - Site charge avec succes !');
    console.log('Fonctionnalites JavaScript actives :');
    console.log('- Menu mobile responsive');
    console.log('- Animations au scroll');
    console.log('- Bouton retour en haut');
    console.log('- Mode sombre');
    console.log('- Compteurs animes');
    console.log('- Lightbox pour images');
    console.log('- Accordeons');
    console.log('- Quiz interactif');
    console.log('- Header sticky');
    console.log('- Tooltips');
    console.log('- Recherche dans la page');
    console.log('- Effet typewriter');
    console.log('- Affichage date/heure');
});
