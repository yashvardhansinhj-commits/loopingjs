
const techStack = [
  { id: 1, tech: "Javascript", version: 7 },
  { id: 2, tech: "NodeJS", version: 24 },
  { id: 3, tech: "ReactJS", version: 18 },
];

console.log("FOR LOOP");

for (let i = 0; i < techStack.length; i++) {
  console.log(techStack[i]);
}


console.log("\nFOR...OF LOOP");

for (const tech of techStack) {
  console.log(tech);
}


console.log("\nFOREACH LOOP");

techStack.forEach((item, index) => {
  console.log(item);

  // Check last item
  if (index === 2) {
    console.log("Last Item:", item);
  }


  if (item.tech === "ReactJS") {
    console.log("ReactJS Found:", item);
  }
});


console.log("\nMAP METHOD");

const techNames = techStack.map((item) => item.tech);

console.log(techNames);