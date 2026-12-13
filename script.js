
// --------------------------------------
// HEIGHTWISE - MAIN JAVASCRIPT
// --------------------------------------

// PAGE NAVIGATION
function showPage(pageId, clickedButton) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const selectedPage = document.getElementById(pageId);
  if (selectedPage) selectedPage.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.remove("active");
  });

  const navButton = clickedButton ||
    document.querySelector(`.nav-btn[data-page="${pageId}"]`);

  if (navButton) navButton.classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageId === "page2") {
    setTimeout(drawGrowthChart, 100);
  }
}

// --------------------------------------
// PAGE 1: HEIGHT CALCULATOR
// --------------------------------------

const heightForm = document.getElementById("heightForm");

heightForm.addEventListener("submit", function(event) {
  event.preventDefault();
  calculateHeight();
});

function calculateHeight() {
  const current = Number(document.getElementById("currentHeight").value);
  const age = Number(document.getElementById("age").value);
  const father = Number(document.getElementById("fatherHeight").value);
  const mother = Number(document.getElementById("motherHeight").value);
  const sex = document.getElementById("sex").value;
  const result = document.getElementById("calculatorResult");

  if (
    !current || !age || !father || !mother || !sex ||
    current < 50 || current > 250 ||
    age < 5 || age > 100 ||
    father < 100 || father > 230 ||
    mother < 100 || mother > 230
  ) {
    result.innerHTML = `
      <span class="result-icon">⚠️</span>
      <div><strong>Please check your measurements.</strong>
      <p>Enter valid numbers in all fields.</p></div>
    `;
    return;
  }

  // Mid-parental height estimate.
  // This is a broad family-based estimate, not a final-height prediction.
  let estimate;

  if (sex === "male") {
    estimate = (father + mother + 13) / 2;
  } else {
    estimate = (father + mother - 13) / 2;
  }

  const lower = estimate - 8.5;
  const upper = estimate + 8.5;

  let currentMessage = "";

  if (current > estimate) {
    currentMessage = "Your current height is above this family-based estimate.";
  } else if (current < estimate) {
    currentMessage = "Your current height is below this family-based estimate.";
  } else {
    currentMessage = "Your current height matches this family-based estimate.";
  }

  result.innerHTML = `
    <span class="result-icon">✨</span>
    <div>
      <span class="height-result-number">${estimate.toFixed(1)} cm</span>
      <strong class="result-description">Rough family-based estimate</strong>
      <p>Broad estimate range: ${lower.toFixed(1)}–${upper.toFixed(1)} cm.</p>
      <p>Your current height: ${current.toFixed(1)} cm.</p>
      <p>${currentMessage}</p>
      <p style="margin-top:9px;">Age entered: ${age}. This calculation does not account for growth stage, puberty timing or your personal growth history. It cannot tell how much more you will grow.</p>
    </div>
  `;
}

// --------------------------------------
// PAGE 2: GROWTH CHART
// --------------------------------------

let growthChartInstance = null;

function drawGrowthChart() {
  const canvas = document.getElementById("growthChart");

  if (!canvas || typeof Chart === "undefined") return;

  if (growthChartInstance) {
    growthChartInstance.destroy();
  }

  growthChartInstance = new Chart(canvas, {
    type: "line",
    data: {
      labels: ["5", "7", "9", "11", "13", "15", "17", "19"],
      datasets: [{
        label: "Illustrative height pattern",
        data: [110, 121, 132, 143, 156, 168, 174, 176],
        borderColor: "#7865c9",
        backgroundColor: "rgba(120, 101, 201, 0.12)",
        fill: true,
        tension: 0.35,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: "#7865c9"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.parsed.y + " cm (illustrative)";
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Age (years)"
          },
          grid: {
            display: false
          }
        },
        y: {
          title: {
            display: true,
            text: "Height (cm)"
          },
          min: 100,
          max: 190,
          ticks: {
            stepSize: 10
          }
        }
      }
    }
  });
}

// --------------------------------------
// PAGE 3: CM TO FEET AND INCHES CONVERTER
// --------------------------------------

document.getElementById("convertBtn").addEventListener("click", convertHeight);

document.getElementById("cmInput").addEventListener("keydown", function(event) {
  if (event.key === "Enter") convertHeight();
});

function convertHeight() {
  const cm = Number(document.getElementById("cmInput").value);
  const output = document.getElementById("conversionResult");

  if (!cm || cm <= 0 || cm > 300) {
    output.innerHTML = `
      <span class="small-label">YOUR CONVERSION</span>
      <strong>Invalid height</strong>
      <p>Please enter a number between 1 and 300 cm.</p>
    `;
    return;
  }

  const totalInches = cm / 2.54;
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches - (feet * 12);

  output.innerHTML = `
    <span class="small-label">YOUR CONVERSION</span>
    <strong>${feet} ft ${inches.toFixed(1)} in</strong>
    <p>${cm.toFixed(1)} centimetres is approximately ${feet} feet and ${inches.toFixed(1)} inches.</p>
  `;
}

// --------------------------------------
// PAGE 4: HEIGHT COMPARISON FIGURES
// --------------------------------------

function makePersonSVG(gender, clothingColor) {
  const isFemale = gender === "female";

  const torso = isFemale
    ? `<path d="M68 91 Q90 79 112 91 L120 178 Q110 197 90 197 Q70 197 60 178 Z" fill="${clothingColor}" stroke="#493d62" stroke-width="2"/>`
    : `<path d="M64 91 Q90 78 116 91 L121 190 L59 190 Z" fill="${clothingColor}" stroke="#493d62" stroke-width="2"/>`;

  const lowerClothing = isFemale
    ? `<path d="M61 183 Q90 194 119 183 L112 255 L68 255 Z" fill="${clothingColor}" stroke="#493d62" stroke-width="2"/>
       <path d="M68 251 L88 251 L84 425 L62 425 Z" fill="#41445a" stroke="#343447" stroke-width="2"/>
       <path d="M92 251 L112 251 L118 425 L96 425 Z" fill="#41445a" stroke="#343447" stroke-width="2"/>`
    : `<path d="M62 184 L118 184 L113 260 L67 260 Z" fill="${clothingColor}" stroke="#493d62" stroke-width="2"/>
       <path d="M68 255 L88 255 L84 425 L62 425 Z" fill="#41445a" stroke="#343447" stroke-width="2"/>
       <path d="M92 255 L112 255 L118 425 L96 425 Z" fill="#41445a" stroke="#343447" stroke-width="2"/>`;

  const arms = `
    <path d="M65 99 Q52 105 49 128 L37 202 Q35 213 44 215 Q52 217 55 205 L75 139 Z"
      fill="#d9a985" stroke="#986f58" stroke-width="2"/>
    <path d="M115 99 Q128 105 131 128 L143 202 Q145 213 136 215 Q128 217 125 205 L105 139 Z"
      fill="#d9a985" stroke="#986f58" stroke-width="2"/>`;

  const neckAndHead = `
    <path d="M80 72 L80 94 Q90 105 100 94 L100 72 Z" fill="#d9a985"/>
    <ellipse cx="90" cy="48" rx="24" ry="30" fill="#e4b995" stroke="#986f58" stroke-width="2"/>
    <path d="M66 45 Q65 12 91 15 Q117 14 114 48 Q108 30 99 28 Q83 38 66 34 Z"
      fill="#40332f"/>`;

  const shoes = `
    <path d="M62 420 L84 420 L84 445 Q78 453 51 453 Q46 448 53 441 Z"
      fill="#343447"/>
    <path d="M96 420 L118 420 L127 441 Q133 448 127 453 L99 453 Q94 449 96 442 Z"
      fill="#343447"/>`;

  return `
    ${neckAndHead}
    ${arms}
    ${torso}
    ${lowerClothing}
    <path d="M88 95 L90 183" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
    ${shoes}
  `;
}

function updatePerson(personNumber) {
  const gender = document.getElementById(`person${personNumber}Gender`).value;
  const height = Number(document.getElementById(`person${personNumber}Height`).value);
  const color = document.getElementById(`person${personNumber}Color`).value;

  const svg = document.getElementById(`person${personNumber}Svg`);
  const drawing = document.getElementById(`person${personNumber}Drawing`);
  const label = document.getElementById(`person${personNumber}Label`);

  if (!height || height < 80 || height > 250) {
    label.textContent = "Enter 80–250 cm";
    drawing.innerHTML = "";
    svg.style.height = "0px";
    return;
  }

  drawing.innerHTML = makePersonSVG(gender, color);

  // 2 pixels represent 1 centimetre.
  const visualHeight = height * 2;
  svg.style.height = `${visualHeight}px`;
  svg.style.width = `${visualHeight * (180 / 462)}px`;

  label.textContent = `${height} cm`;
}

function compareHeights() {
  const height1 = Number(document.getElementById("person1Height").value);
  const height2 = Number(document.getElementById("person2Height").value);
  const summary = document.getElementById("comparisonSummary");

  if (
    !height1 || !height2 ||
    height1 < 80 || height1 > 250 ||
    height2 < 80 || height2 > 250
  ) {
    summary.textContent = "Please enter both heights between 80 and 250 cm.";
    return;
  }

  updatePerson(1);
  updatePerson(2);

  const difference = Math.abs(height1 - height2);

  if (difference === 0) {
    summary.textContent = "Both people are the same height!";
  } else if (height1 > height2) {
    summary.textContent = `Person 1 is ${difference} cm taller than Person 2.`;
  } else {
    summary.textContent = `Person 2 is ${difference} cm taller than Person 1.`;
  }
}

document.getElementById("compareBtn").addEventListener("click", compareHeights);

// Update the illustrations when settings change.
[
  "person1Gender",
  "person1Height",
  "person1Color",
  "person2Gender",
  "person2Height",
  "person2Color"
].forEach(id => {
  document.getElementById(id).addEventListener("change", compareHeights);
});

// Initial figures
updatePerson(1);
updatePerson(2);
compareHeights();

// Draw the chart if the growth page is already visible.
if (document.getElementById("page2").classList.contains("active")) {
  drawGrowthChart();
}
