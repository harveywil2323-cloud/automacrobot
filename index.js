// Logic for automatic farm building
function autoFarmBuilding(resources) {
    const requiredWood = 100;  // Example requirement
    const requiredOre = 50;     // Example requirement

    if (resources.wood >= requiredWood && resources.ore >= requiredOre) {
        buildFarm(); // Function that handles farm building
        console.log('Farm built automatically!');
    } else {
        console.log('Not enough resources to build a farm.');
    }
}

function buildFarm() {
    // Implementation for building a farm
}

// Example usage
const playerResources = { wood: 120, ore: 60 };
autoFarmBuilding(playerResources);