console.log("PlantPal is growing!");

const starterPlants = ["Monstera", "Snake Plant", "Pothos"];
starterPlants.forEach((plant, index) => {

    // Dry soil has a moisture reading below 30, so we filter for p.moisture < 30 instead of > 30.
  console.log(`${index + 1}. ${plant}`);
});