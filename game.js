class Player {
    constructor(id, name, color, icon) {
        this.id = id;
        this.name = name;
        this.color = color;
        this.icon = icon;
        this.position = 0;
        this.money = 1500;
        this.properties = [];
        this.inJail = false;
        this.jailTurns = 0;
    }
}

class Game {
    constructor() {
        this.players = [
            new Player(0, "Player 1", "#FFADAD", "🦄"),
            new Player(1, "Player 2", "#CAFFBF", "🐶")
        ];
        this.currentPlayerIndex = 0;
        this.board = BOARD_DATA;
        this.dice = [1, 1];
        this.gameOver = false;
    }

    getCurrentPlayer() {
        return this.players[this.currentPlayerIndex];
    }

    rollDice() {
        this.dice[0] = Math.floor(Math.random() * 6) + 1;
        this.dice[1] = Math.floor(Math.random() * 6) + 1;
        return this.dice[0] + this.dice[1];
    }

    movePlayer(steps) {
        const player = this.getCurrentPlayer();
        const oldPosition = player.position;
        player.position = (player.position + steps) % 40;

        // Passed GO
        if (player.position < oldPosition && !player.inJail) {
            player.money += 200;
            console.log(`${player.name} passed GO and collected $200!`);
        }

        return player.position;
    }

    handleLanding(position) {
        const player = this.getCurrentPlayer();
        const space = this.board[position];
        let result = { type: space.type, space: space };

        switch (space.type) {
            case 'property':
            case 'railroad':
            case 'utility':
                if (!space.owner) {
                    result.action = 'can_buy';
                } else if (space.owner !== player.id) {
                    result.action = 'pay_rent';
                    this.payRent(player, space);
                }
                break;
            case 'tax':
                player.money -= space.price;
                result.action = 'paid_tax';
                break;
            case 'gotojail':
                player.position = 10;
                player.inJail = true;
                result.action = 'jailed';
                break;
            case 'chance':
                result.card = this.drawCard(CHANCE_CARDS);
                this.executeCardAction(player, result.card);
                break;
            case 'chest':
                result.card = this.drawCard(CHEST_CARDS);
                this.executeCardAction(player, result.card);
                break;
        }
        return result;
    }

    payRent(player, space) {
        const owner = this.players.find(p => p.id === space.owner);
        let rent = space.rent;
        // Basic rent logic - can be expanded for sets/houses
        player.money -= rent;
        owner.money += rent;
        console.log(`${player.name} paid $${rent} rent to ${owner.name}`);
    }

    buyProperty() {
        const player = this.getCurrentPlayer();
        const space = this.board[player.position];
        if (player.money >= space.price) {
            player.money -= space.price;
            player.properties.push(space.id);
            space.owner = player.id;
            return true;
        }
        return false;
    }

    drawCard(deck) {
        return deck[Math.floor(Math.random() * deck.length)];
    }

    executeCardAction(player, card) {
        switch (card.action) {
            case 'move':
                player.position = card.target;
                break;
            case 'collect':
                player.money += card.amount;
                break;
            case 'pay':
                player.money -= card.amount;
                break;
            case 'gotojail':
                player.position = 10;
                player.inJail = true;
                break;
            case 'move_back':
                player.position = (player.position - card.amount + 40) % 40;
                break;
        }
    }

    nextTurn() {
        this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
    }
}
