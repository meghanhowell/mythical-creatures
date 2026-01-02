const mythicalCreatures = [
	{name: "Dragon", type: "Fire", lastSeen: "Volcano Valley"},
	{name: "Mermaid", type: "Water", lastSeen: "Coral Caves"},
	{name: "Unicorn", type: "Land", lastSeen: "Enchanted Forest"},
	{name: "Griffin", type: "Air", lastSeen: "Highwind Mountains"},
	{name: "Kraken", type: "Water", lastSeen: "Abyssal Depths"}
];

function findByType(creatures, type) {
	for(let i = 0; i < creatures.length; i++) {
		if(creatures[i].type === type) {
			return creatures[i];
		}

	}
}

console.log(findByType(mythicalCreatures, "Water"));

function findCreatureIndex(creatures, name) {
    for(let i = 0; i < creatures.length; i++) {
        if(creatures[i].name === name) {
            return i;
        }
    }   
    return -1;
}

console.log(findCreatureIndex(mythicalCreatures, "Griffin"));   

function findByLocation(creatures, location) {
    for(let i = 0; i < creatures.length; i++) {
        if(creatures[i].lastSeen === location) {
            return creatures[i];
        }
    }
}

console.log(findByLocation(mythicalCreatures, "Enchanted Forest"));
