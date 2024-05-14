const assert = require("assert");

function render(days) {
  return days.map((day) => `${day}: clear`).join("\n");
}

assert.ok(render(["Mon"]).includes("clear"));
console.log("card test passed");
