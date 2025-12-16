document.addEventListener('DOMContentLoaded', () => {

    const container = document.querySelector('.bento-container');
    const cards = document.querySelectorAll('.bento-card');

    container.onmousemove = e => {
        for (const card of cards) {
            const rect = card.getBoundingClientRect(),
                x = e.clientX - rect.left,
                y = e.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        }
    }

});
