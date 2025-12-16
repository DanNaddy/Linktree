document.addEventListener('DOMContentLoaded', () => {
    // Add any specific interactive logic here
    console.log('Nineetiestudio Linktree Loaded');

    // Example: Add a simple tilt effect to buttons (optional, lighter version)
    const cards = document.querySelectorAll('.link-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Subtle highlight effect follower
            // You can implement a custom cursor or background gradient shift here if desired
        });
    });
});
