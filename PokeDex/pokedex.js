document.getElementById('pokeForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const name = document.getElementById('pokeInput').value.trim().toLowerCase();
    const card = document.getElementById('card');
    card.textContent = 'Loading...';

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if (!response.ok) {
            card.textContent = 'Pokémon not found!';
            return;
        }
        const data = await response.json();

        // Get abilities
        const abilities = data.abilities.map(a => a.ability.name).join(', ');

        // Get stats
        const stats = data.stats.map(s => `${s.stat.name}: ${s.base_stat}`).join(', ');

        // Get image
        const img = data.sprites.front_default;

        card.innerHTML = `
            <img src="${img}" alt="${data.name}" class="pokemon-img">
            <div class="pokemon-name">${data.name.charAt(0).toUpperCase() + data.name.slice(1)}</div>
            <div class="pokemon-section"><span>Abilities:</span> ${abilities}</div>
            <div class="pokemon-section"><span>Stats:</span> ${stats}</div>
            <div class="pokemon-section"><span>Type:</span> ${data.types.map(t => t.type.name).join(', ')}</div>
        `;
    } catch (error) {
        card.textContent = 'Error fetching Pokémon data.';
    }
});