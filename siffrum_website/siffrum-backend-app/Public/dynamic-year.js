// Auto-update year in footer
document.addEventListener('DOMContentLoaded', function() {
    const currentYear = new Date().getFullYear();
    const yearElements = document.querySelectorAll('#currentYear, .current-year');
    
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
});