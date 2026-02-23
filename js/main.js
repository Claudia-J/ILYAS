// --- Load News on Index Page ---
document.addEventListener('DOMContentLoaded', () => {
    const newsContainer = document.getElementById('news-container');

    // Only run if on the page with news container
    if (newsContainer) {
        fetch('noticias.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                newsContainer.innerHTML = ''; // Clear loading message
                data.forEach(noticia => {
                    const card = document.createElement('div');
                    card.className = 'news-card';
                    card.innerHTML = `
                        <h3>${noticia.titulo}</h3>
                        <p><small>${noticia.fecha}</small></p>
                        <p>${noticia.descripcion}</p>
                    `;
                    newsContainer.appendChild(card);
                });
            })
            .catch(error => {
                console.error('Error loading news:', error);
                newsContainer.innerHTML = '<p>Error al cargar las noticias.</p>';
            });
    }

    // --- Gallery Lightbox Logic ---
    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('modal-img');

    // Only run if modal exists (on gallery page)
    if (modal) {
        const images = document.querySelectorAll('.gallery-item img');
        
        images.forEach(img => {
            img.addEventListener('click', (e) => {
                modal.style.display = 'flex';
                modalImg.src = e.target.src;
            });
        });
    }
});

function closeModal() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}