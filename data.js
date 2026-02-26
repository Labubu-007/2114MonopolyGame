const BOARD_DATA = [
    { id: 0, name: "START", type: "go", price: 0, rent: 0, color: "white", icon: "🏠" },
    { id: 1, name: "Peach Grove", type: "property", price: 60, rent: 2, color: "pink", icon: "🍑" },
    { id: 2, name: "Chest", type: "chest", price: 0, rent: 0, color: "lightgray", icon: "🎁" },
    { id: 3, name: "Berry Lane", type: "property", price: 60, rent: 4, color: "pink", icon: "🍓" },
    { id: 4, name: "Sugar Tax", type: "tax", price: 200, rent: 0, color: "white", icon: "🍩" },
    { id: 5, name: "Bunny Rail", type: "railroad", price: 200, rent: 25, color: "white", icon: "🐰" },
    { id: 6, name: "Minty Way", type: "property", price: 100, rent: 6, color: "lightblue", icon: "🌿" },
    { id: 7, name: "Chance", type: "chance", price: 0, rent: 0, color: "lightgray", icon: "🎲" },
    { id: 8, name: "Candy Street", type: "property", price: 100, rent: 6, color: "lightblue", icon: "🍭" },
    { id: 9, name: "Toffee Terrace", type: "property", price: 120, rent: 8, color: "lightblue", icon: "🍬" },
    { id: 10, name: "JAIL", type: "jail", price: 0, rent: 0, color: "white", icon: "🔒" },
    { id: 11, name: "Lemon Lawn", type: "property", price: 140, rent: 10, color: "yellow", icon: "🍋" },
    { id: 12, name: "Electric Co.", type: "utility", price: 150, rent: 0, color: "white", icon: "💡" },
    { id: 13, name: "Honey Hub", type: "property", price: 140, rent: 10, color: "yellow", icon: "🍯" },
    { id: 14, name: "Citrus Court", type: "property", price: 160, rent: 12, color: "yellow", icon: "🍊" },
    { id: 15, name: "Kitty Rail", type: "railroad", price: 200, rent: 25, color: "white", icon: "🐱" },
    { id: 16, name: "Sky Garden", type: "property", price: 180, rent: 14, color: "orange", icon: "☁️" },
    { id: 17, name: "Chest", type: "chest", price: 0, rent: 0, color: "lightgray", icon: "🎁" },
    { id: 18, name: "Cloud Castle", type: "property", price: 180, rent: 14, color: "orange", icon: "🏰" },
    { id: 19, name: "Sunset Strip", type: "property", price: 200, rent: 16, color: "orange", icon: "🌇" },
    { id: 20, name: "PARK", type: "free", price: 0, rent: 0, color: "white", icon: "🌳" },
    { id: 21, name: "Ruby Road", type: "property", price: 220, rent: 18, color: "red", icon: "💎" },
    { id: 22, name: "Chance", type: "chance", price: 0, rent: 0, color: "lightgray", icon: "🎲" },
    { id: 23, name: "Rose Route", type: "property", price: 220, rent: 18, color: "red", icon: "🌹" },
    { id: 24, name: "Cherry Close", type: "property", price: 240, rent: 20, color: "red", icon: "🍒" },
    { id: 25, name: "Puppy Rail", type: "railroad", price: 200, rent: 25, color: "white", icon: "🐶" },
    { id: 26, name: "Sunny Side", type: "property", price: 260, rent: 22, color: "gold", icon: "☀️" },
    { id: 27, name: "Daisy Drive", type: "property", price: 260, rent: 22, color: "gold", icon: "🌼" },
    { id: 28, name: "Water Works", type: "utility", price: 150, rent: 0, color: "white", icon: "💧" },
    { id: 29, name: "Golden Gate", type: "property", price: 280, rent: 24, color: "gold", icon: "🌉" },
    { id: 30, name: "GOTO JAIL", type: "gotojail", price: 0, rent: 0, color: "white", icon: "👮" },
    { id: 31, name: "Forest Way", type: "property", price: 300, rent: 26, color: "green", icon: "🌲" },
    { id: 32, name: "Ivy Island", type: "property", price: 300, rent: 26, color: "green", icon: "🌿" },
    { id: 33, name: "Chest", type: "chest", price: 0, rent: 0, color: "lightgray", icon: "🎁" },
    { id: 34, name: "Emerald Eye", type: "property", price: 320, rent: 28, color: "green", icon: "👁️" },
    { id: 35, name: "Panda Rail", type: "railroad", price: 200, rent: 25, color: "white", icon: "🐼" },
    { id: 36, name: "Chance", type: "chance", price: 0, rent: 0, color: "lightgray", icon: "🎲" },
    { id: 37, name: "Royal Road", type: "property", price: 350, rent: 35, color: "purple", icon: "👑" },
    { id: 38, name: "Luxury Tax", type: "tax", price: 100, rent: 0, color: "white", icon: "💎" },
    { id: 39, name: "Dream Drive", type: "property", price: 400, rent: 50, color: "purple", icon: "✨" }
];

const CHANCE_CARDS = [
    { text: "Advance to START!", action: "move", target: 0 },
    { text: "Bank error in your favor! Collect $200", action: "collect", amount: 200 },
    { text: "Doctor's fee. Pay $50", action: "pay", amount: 50 },
    { text: "Go to JAIL!", action: "gotojail" },
    { text: "It's your birthday! Collect $10 from every player", action: "collect_all", amount: 10 }
];

const CHEST_CARDS = [
    { text: "Advance to Sunset Strip", action: "move", target: 19 },
    { text: "Speeding fine $15", action: "pay", amount: 15 },
    { text: "Your building loan matures. Collect $150", action: "collect", amount: 150 },
    { text: "You have won second prize in a beauty contest. Collect $10", action: "collect", amount: 10 },
    { text: "Go back 3 spaces", action: "move_back", amount: 3 }
];
