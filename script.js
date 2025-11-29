const summonBtn = document.getElementById('summon-btn');
const removeBtn = document.getElementById('remove-btn');
const flowerContainer = document.getElementById('flower-container');

summonBtn.addEventListener('click', () => {
    const flower = document.createElement('div');
    flower.className = 'flower';
    flower.textContent = '🌹'; // You can replace this with any flower emoji or image

    // Random position within the viewport
    const maxX = window.innerWidth - 60; // Subtract flower size to avoid overflow
    const maxY = window.innerHeight - 60;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    flower.style.left = `${randomX}px`;
    flower.style.top = `${randomY}px`;

    flowerContainer.appendChild(flower);

    // Trigger animation by adding class after a short delay
    setTimeout(() => {
        flower.classList.add('visible');
    }, 10);
});

removeBtn.addEventListener('click', () => {
    flowerContainer.innerHTML = ''; // This removes all flowers
});