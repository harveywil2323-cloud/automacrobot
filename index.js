// Auto-Macroer Bot Game Logic

class MacroerBot {
    constructor() {
        this.resources = {
            wood: 0,
            ore: 0,
            money: 0
        };
        this.farmingCycleTime = 10000; // time in milliseconds
    }

    logResources() {
        console.log(`Wood: ${this.resources.wood}, Ore: ${this.resources.ore}, Money: ${this.resources.money}`);
    }

    gatherWood(amount) {
        this.resources.wood += amount;
        console.log(`Gathered ${amount} wood.`);
        this.logResources();
    }

    gatherOre(amount) {
        this.resources.ore += amount;
        console.log(`Gathered ${amount} ore.`);
        this.logResources();
    }

    earnMoney(amount) {
        this.resources.money += amount;
        console.log(`Earned ${amount} money.`);
        this.logResources();
    }

    buildFarm() {
        console.log(`Farm built!`);
    }

    startFarmingCycle() {
        setInterval(() => {
            this.gatherWood(Math.floor(Math.random() * 10) + 1);
            this.gatherOre(Math.floor(Math.random() * 5) + 1);
            this.earnMoney(Math.floor(Math.random() * 20) + 10);
        }, this.farmingCycleTime);
    }
}

// Instantiate and start the bot
const bot = new MacroerBot();
bot.startFarmingCycle();