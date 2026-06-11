// Global State Variable Tracker for App Simulation
let baselineViewMode = "desktop";

// Intelligent Auto-Suggestion View Engine Initialization
function initDynamicAutoViewEngine() {
    const popup = document.getElementById('viewSuggestionPopup');
    
    // Check viewport constraints. Only launch popups if browsing on wide screens.
    if (window.innerWidth > 900) {
        setTimeout(() => {
            if (popup) popup.classList.add('show-popup');
        }, 1200); // Smooth entrance delay setup
    }
}

// Interactive Text Toggle Processing Router
function triggerAutoViewSwitch() {
    const container = document.getElementById('viewModeContainer');
    const txtNode = document.getElementById('popupText');
    const mobileMenu = document.getElementById('mobileMenu');
    
    // Reset layout structural drawer overlays to protect presentation logic
    mobileMenu.style.display = "none";

    if (baselineViewMode === "desktop") {
        // Shift layout framework into simulated mobile architecture
        container.classList.add('simulated-mobile-view');
        txtNode.innerHTML = `Mobile layout active. <span class="popup-link" onclick="triggerAutoViewSwitch()">Switch back to Desktop Framework?</span>`;
        baselineViewMode = "mobile";
    } else {
        // Return back to standard fluid full screen architecture
        container.classList.remove('simulated-mobile-view');
        txtNode.innerHTML = `Desktop layout active. <span class="popup-link" onclick="triggerAutoViewSwitch()">Switch to Mobile Preview?</span>`;
        baselineViewMode = "desktop";
    }
}

// Close popup component
function closePopup() {
    const popup = document.getElementById('viewSuggestionPopup');
    if (popup) popup.classList.remove('show-popup');
}

// Single Page Nav Architecture Matrix
function navigateTo(sectionId) {
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });

    const sections = document.querySelectorAll('.web-section');
    sections.forEach(sec => {
        sec.classList.remove('active-section');
    });
    
    document.getElementById(`${sectionId}-sec`).classList.add('active-section');
}

// Hamburger Drawer System
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const toggleBtn = document.getElementById('hamburger-toggle-btn');
    
    if (menu.style.display === "flex") {
        menu.style.display = "none";
        toggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    } else {
        menu.style.display = "flex";
        toggleBtn.innerHTML = '<i class="fa-solid fa-xmark" style="color:#9b51e0;"></i>';
    }
}

// Location Switcher Engine
function switchLocation(locationKey) {
    const buttons = document.querySelectorAll('.loc-tab-btn');
    const panels = document.querySelectorAll('.location-panel');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    panels.forEach(panel => panel.classList.remove('active-loc'));
    
    if(locationKey === 'pune') {
        buttons[0].classList.add('active');
        document.getElementById('loc-pune').classList.add('active-loc');
    } else {
        buttons[1].classList.add('active');
        document.getElementById('loc-salem').classList.add('active-loc');
    }
}

// Launch Lifecycle App Execution Core
document.addEventListener("DOMContentLoaded", function() {
    // Fire up the automatic popup routine
    initDynamicAutoViewEngine();

    const triggers = document.querySelectorAll('.accordion-trigger');
    triggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const currentNode = this.parentElement;
            const parentContainer = currentNode.parentElement;
            const openNodes = parentContainer.querySelectorAll('.accordion-node.open');
            
            openNodes.forEach(node => {
                if(node !== currentNode) {
                    node.classList.remove('open');
                }
            });
            
            currentNode.classList.toggle('open');
        });
    });

    const form = document.getElementById('terminalForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Transmission verified. Data uplink successfully established with KMBA Core Servers.');
            form.reset();
        });
    }
});