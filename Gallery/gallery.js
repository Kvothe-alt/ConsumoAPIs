async function loadGallery() {
    const response = await fetch('https://jsonplaceholder.typicode.com/photos');
    const photos = await response.json();
    const randomPhotos = [];
    const usedIndexes = new Set();
    while (randomPhotos.length < 20) {
        const idx = Math.floor(Math.random() * photos.length);
        if (!usedIndexes.has(idx)) {
            usedIndexes.add(idx);
            randomPhotos.push(photos[idx]);
        }
    }
    const gallery = document.getElementById('gallery');
    randomPhotos.forEach(photo => {
        const img = document.createElement('img');
        img.src = photo.thumbnailUrl;
        img.alt = photo.title;
        gallery.appendChild(img);
    });
}
loadGallery();