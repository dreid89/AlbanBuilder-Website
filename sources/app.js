
function toggleNavigationMenu() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    const currentDisplay = getComputedStyle(navbar).display;
    navbar.style.display = currentDisplay === 'none' ? 'block' : 'none';
    console.log('Navbar display:', navbar.style.display);
}

function navbarIsWrapped() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return false;
    
    const children = Array.from(navbar.children);
    if (children.length === 0) return false;
    
    const firstTop = children[0].offsetTop;
        // If any child is on a new "line", its offsetTop will be greater
    return children.some(child => child.offsetTop > firstTop);
}

function footerExceedsRem(remThreshold, bufferRem = 0.25) {
    const footer = document.querySelector('.footer');
    if (!footer) return false;
    
    const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const thresholdPx = remThreshold * rootFontSize;
    const bufferPx = bufferRem * rootFontSize; // hysteresis buffer
    const footerHeight = footer.offsetHeight;
    
        // Use hysteresis: only flip state when clearly outside buffer zone
    if (!footerCollapsedState && footerHeight > thresholdPx + bufferPx) {
        return true; // collapse
    } else if (footerCollapsedState && footerHeight < thresholdPx - bufferPx) {
        return false; // expand
    }
    
        // Otherwise, no change — retain current state
    return footerCollapsedState;
}


let headerCollapsedState = false;
let footerCollapsedState = false;

function checkNavLayout() {
    const navbar = document.querySelector('.navbar');
    const footer = document.querySelector('.footer');
    const menuIcon = document.querySelector('.menu-icon');
    if (!navbar || !menuIcon) return;

    const navbarShouldCollapse = navbarIsWrapped(); // collapse if header > 10rem
    if (headerCollapsedState !== navbarShouldCollapse) {
        headerCollapsedState = navbarShouldCollapse;
        navbar.setAttribute('collapsed', navbarShouldCollapse ? 'true' : 'false');
        menuIcon.classList.toggle('hidden', !navbarShouldCollapse);
        console.log('Navbar collapse state:', navbarShouldCollapse);
    }
    
    const footerShouldCollapse = footerExceedsRem(5); // collapse if header > 10rem
    if (footerCollapsedState !== footerShouldCollapse) {
        footerCollapsedState = footerShouldCollapse;
        footer.setAttribute('collapsed', footerShouldCollapse ? 'true' : 'false');
        console.log('footer collapse state:', footerShouldCollapse);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Run pre-paint layout calculation
    checkNavLayout();

    // Hide layout flicker
    document.body.classList.remove('ready');
    requestAnimationFrame(() => {
        checkNavLayout();
        document.body.classList.add('ready');
    });

    let lastDims = {
        width: window.innerWidth,
        height: window.innerHeight,
    };

    let resizeTimer = null;

    // Unified resize/orientation handler
    function handleViewportChange(force = false) {
        const newDims = {
            width: window.innerWidth,
            height: window.innerHeight,
        };

        const changed =
            newDims.width !== lastDims.width ||
            newDims.height !== lastDims.height;

        if (changed || force) {
            lastDims = newDims;
            clearTimeout(resizeTimer);

            // Phase 1: quick recheck
            resizeTimer = setTimeout(() => {
                checkNavLayout();

                // Phase 2: delayed stabilization check (after Safari reflows)
                setTimeout(() => checkNavLayout(), 300);
            }, 150);
        }
    }

    // Resize and rotation events
    window.addEventListener('resize', () => handleViewportChange(false));
    window.addEventListener('orientationchange', () => handleViewportChange(true));

    // Safari restores cached pages without triggering DOMContentLoaded
    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            // Run forced layout update after bfcache restore
            setTimeout(() => handleViewportChange(true), 100);
        }
    });

    // Force one initial check after window is visually ready
    window.addEventListener('load', () => {
        setTimeout(() => handleViewportChange(true), 200);
    });
});

let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const banner = document.querySelector('.banner');
            if (banner) banner.style.display = window.scrollY < 10 ? 'block' : 'none';
            ticking = false;
        });
        ticking = true;
    }
});
