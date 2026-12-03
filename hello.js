console.log("PlantPal is growing!");

const starterPlants = ["Monstera", "Snake Plant", "Pothos"];
starterPlants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

// Challenge 1: Added 3 more plants (Peace Lily at 30, ZZ Plant at 18, Fern at 45).
// Moisture below 30 needs water; moisture of exactly 30 is left out with `< 30` so it isn't overwatered.
const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Peace Lily", moisture: 30 },
  { name: "ZZ Plant", moisture: 18 },
  { name: "Fern", moisture: 45 },
];

// Dry soil is below 30, so use `< 30` instead of `> 30`.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));