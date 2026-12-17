// Smart FoodGuard AI - illustrative front-end screening prototype.
// These ranges are demo rules only, not validated food-safety standards.
const demoRanges = {
  "Milk": [{min:6.4,max:6.8},{min:5,max:9},{min:0,max:10}],
  "Cooking oil": [{min:5,max:9},{min:0,max:10},{min:1,max:8}],
  "Water": [{min:6.5,max:8.5},{min:0,max:5},{min:0,max:5}],
  "Custom sample": [{min:0,max:10},{min:0,max:10},{min:0,max:10}]
};

const form = document.getElementById("screeningForm");
const output = document.getElementById("resultContent");
const sampleBtn = document.getElementById("sampleBtn");

sampleBtn.addEventListener("click", () => {
  document.getElementById("foodType").value = "Milk";
  document.getElementById("reading1").value = "6.6";
  document.getElementById("reading2").value = "7.1";
  document.getElementById("reading3").value = "4.8";
  document.getElementById("notes").value = "Illustrative sample";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const food = document.getElementById("foodType").value;
  const values = ["reading1","reading2","reading3"].map(id => Number(document.getElementById(id).value));
  const notes = document.getElementById("notes").value.trim();
  const ranges = demoRanges[food];
  const flagged = values.some((value, index) => value < ranges[index].min || value > ranges[index].max);
  const status = flagged ? "REVIEW SUGGESTED" : "WITHIN DEMO RANGE";
  const heading = flagged ? "Further testing may be needed" : "No unusual values detected";
  const explanation = flagged
    ? "At least one entered value falls outside this prototype's illustrative range. Consider confirming the sample through an appropriate laboratory test."
    : "All entered values fall within this prototype's illustrative ranges. This is not proof that the food is safe to consume.";
  output.className = "result-content";
  output.innerHTML = `
    <span class="status ${flagged ? "review" : "normal"}">${status}</span>
    <h3>${heading}</h3>
    <p>${explanation}</p>
    <div class="result-values"><strong>${escapeHtml(food)}</strong> · Readings: ${values.join(" / ")}${notes ? `<br>Notes: ${escapeHtml(notes)}` : ""}</div>
  `;
});

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  })[char]);
}
