document.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
    const boardEl = document.getElementById('monopoly-board');
    const rollBtn = document.getElementById('roll-btn');
    const buyBtn = document.getElementById('buy-btn');
    const endBtn = document.getElementById('end-btn');
    const logEl = document.getElementById('game-log');
    const playersInfoEl = document.getElementById('players-info');
    const modal = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');

    // Initialize Board
    function createBoard() {
        // Layout logic: Monopoly is 11x11, outer ring
        BOARD_DATA.forEach((space, index) => {
            const spaceEl = document.createElement('div');
            spaceEl.className = 'space';
            spaceEl.id = `space-${index}`;

            // Grid Position Logic
            let row, col;
            if (index <= 10) { row = 11; col = 11 - index; }
            else if (index <= 20) { row = 11 - (index - 10); col = 1; }
            else if (index <= 30) { row = 1; col = index - 19; }
            else { row = index - 29; col = 11; }

            spaceEl.style.gridRow = row;
            spaceEl.style.gridColumn = col;

            if (space.type === 'property') {
                const colorBar = document.createElement('div');
                colorBar.className = 'color-bar';
                colorBar.style.backgroundColor = space.color;
                spaceEl.appendChild(colorBar);
            }

            const name = document.createElement('div');
            name.innerText = space.name;
            spaceEl.appendChild(name);

            const icon = document.createElement('div');
            icon.className = 'icon';
            icon.innerText = space.icon;
            spaceEl.appendChild(icon);

            if (space.price > 0) {
                const price = document.createElement('div');
                price.className = 'price';
                price.innerText = `$${space.price}`;
                spaceEl.appendChild(price);
            }

            boardEl.appendChild(spaceEl);
        });

        // Add tokens
        game.players.forEach(player => {
            const token = document.createElement('div');
            token.className = 'token';
            token.id = `token-${player.id}`;
            token.innerText = player.icon;
            token.style.backgroundColor = player.color;
            token.style.borderRadius = '50%';
            boardEl.appendChild(token);
            updateTokenPosition(player);
        });
    }

    function updateTokenPosition(player) {
        const token = document.getElementById(`token-${player.id}`);
        const space = document.getElementById(`space-${player.position}`);
        const rect = space.getBoundingClientRect();
        const boardRect = boardEl.getBoundingClientRect();

        // Offset multiple tokens on same space
        const offset = player.id * 5;
        token.style.top = `${space.offsetTop + 20 + offset}px`;
        token.style.left = `${space.offsetLeft + 20 + offset}px`;
    }

    function updateUI() {
        playersInfoEl.innerHTML = '';
        game.players.forEach((p, idx) => {
            const card = document.createElement('div');
            card.className = `player-card ${idx === game.currentPlayerIndex ? 'active' : ''}`;
            card.style.borderLeftColor = p.color;
            card.innerHTML = `
                <div class="player-header">
                    <span>${p.icon} <strong>${p.name}</strong></span>
                    <span class="player-money">$${p.money}</span>
                </div>
                <div>Position: ${game.board[p.position].name}</div>
            `;
            playersInfoEl.appendChild(card);
        });
    }

    function addLog(msg) {
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.innerText = msg;
        logEl.prepend(entry);
    }

    // Action Handlers
    rollBtn.addEventListener('click', () => {
        const player = game.getCurrentPlayer();
        const roll = game.rollDice();

        document.getElementById('die1').innerText = game.dice[0];
        document.getElementById('die2').innerText = game.dice[1];

        addLog(`${player.name} rolled a ${roll}! 🎲`);

        const newPos = game.movePlayer(roll);
        updateTokenPosition(player);

        const landResult = game.handleLanding(newPos);
        handleLandingUI(landResult);

        rollBtn.classList.add('hidden');
        endBtn.classList.remove('hidden');
        updateUI();
    });

    function handleLandingUI(result) {
        const player = game.getCurrentPlayer();
        addLog(`${player.name} landed on ${result.space.name} ${result.space.icon}`);

        if (result.action === 'can_buy') {
            buyBtn.classList.remove('hidden');
            buyBtn.innerText = `Buy ${result.space.name} for $${result.space.price}? 🏡`;
        } else if (result.action === 'pay_rent') {
            addLog(`Paid rent! 💸`);
        } else if (result.card) {
            showModal(result.card.text, "Card Drawn! ✨", "var(--secondary-color)");
        }
    }

    buyBtn.addEventListener('click', () => {
        const success = game.buyProperty();
        if (success) {
            addLog(`Bought property! 🏠`);
            buyBtn.classList.add('hidden');
            updateUI();
        }
    });

    endBtn.addEventListener('click', () => {
        game.nextTurn();
        rollBtn.classList.remove('hidden');
        endBtn.classList.add('hidden');
        buyBtn.classList.add('hidden');
        updateUI();
    });

    function showModal(content, title, color) {
        document.getElementById('card-header').innerText = title;
        document.getElementById('card-header').style.backgroundColor = color;
        document.getElementById('card-body').innerText = content;
        modal.classList.remove('hidden');
    }

    modalClose.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    createBoard();
    updateUI();
});
