console.log("The Primal OS - Interactive Mode Active");

// 1. Prepare elements for Typewriter Effect
const typeElements = document.querySelectorAll('.type-on-scroll');

typeElements.forEach(el => {
    // Store original text
    el.dataset.fullText = el.innerText.trim();
    // Clear text initially but keep element size roughly if possible (or just empty it)
    el.innerText = '';
    el.classList.add('opacity-0'); // Hide initially until observed
});

// 2. Typewriter Logic
function typeWriter(element, text, speed = 30) {
    let i = 0;
    element.classList.remove('opacity-0'); // Make visible
    element.classList.add('type-cursor'); // Add cursor
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            // Remove cursor after a delay when typing finishes
            setTimeout(() => {
                element.classList.remove('type-cursor');
            }, 2000);
        }
    }
    type();
}

// 3. Observer for Typing
const typeObserverOptions = {
    threshold: 0.2, // Trigger when 20% visible
    rootMargin: "0px 0px -50px 0px" // Trigger slightly before bottom
};

const typeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            // Only type if not already typed
            if (!el.dataset.typed) {
                const fullText = el.dataset.fullText;
                typeWriter(el, fullText, 25); // Speed in ms
                el.dataset.typed = "true";
                observer.unobserve(el); // Only run once
            }
        }
    });
}, typeObserverOptions);

// Start observing
typeElements.forEach(el => {
    typeObserver.observe(el);
});

// Optional: Add hover glow boost
document.querySelectorAll('.animate-glow').forEach(el => {
    el.addEventListener('mouseenter', () => {
        el.style.animationDuration = '0.5s'; // Fast pulse on interaction
    });
    el.addEventListener('mouseleave', () => {
        el.style.animationDuration = '3s'; // Return to slow pulse
    });
});

// --- POPUP LOGIC ---

// Function to handle popup closing
function closePopup() {
    const popup = document.getElementById('promo-popup');
    if (popup) {
        popup.classList.add('opacity-0');
        setTimeout(() => {
            popup.classList.add('hidden');
        }, 700); // Matches CSS transition duration
    }
}

// Wait 30 seconds (30000ms) before showing popup
setTimeout(() => {
    const popup = document.getElementById('promo-popup');
    if(popup) {
        popup.classList.remove('hidden');
        // Use requestAnimationFrame to ensure the remove hidden has processed before starting opacity transition
        requestAnimationFrame(() => {
            popup.classList.remove('opacity-0');
        });
    }
}, 30000);

// Close listeners
document.getElementById('close-popup')?.addEventListener('click', closePopup);
document.getElementById('close-popup-btn')?.addEventListener('click', closePopup);
