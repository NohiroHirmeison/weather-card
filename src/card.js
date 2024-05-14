const days = ["Mon", "Tue", "Wed"];

function render() {
  return days.map((day) => `${day}: clear`).join("\n");
}

console.log(render());
