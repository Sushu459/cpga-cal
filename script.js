function createInputs() {
  const semesterCount = document.getElementById("semesterCount").value;
  const inputDiv = document.getElementById("inputFields");
  inputDiv.innerHTML = "";

  for (let i = 1; i <= semesterCount; i++) {
    inputDiv.innerHTML += `
      <input type="number" step="0.01" min="0" max="10" 
        placeholder="Enter SGPA for Semester ${i}" id="sgpa${i}">
    `;
  }
}

function calculateCGPA() {
  const semesterCount = document.getElementById("semesterCount").value;
  if (!semesterCount) {
    alert("Please select the number of semesters.");
    return;
  }

  let total = 0;
  for (let i = 1; i <= semesterCount; i++) {
    const val = parseFloat(document.getElementById(`sgpa${i}`).value);
    if (isNaN(val) || val < 0 || val > 10) {
      alert(`Enter valid SGPA for Semester ${i}`);
      return;
    }
    total += val;
  }

  const cgpa = (total / semesterCount).toFixed(2);
  const percentage = (cgpa * 9.5).toFixed(2);

  let classification = "";
  let classColor = "";
  if (cgpa >= 8.5) {
    classification = "First Class with Distinction";
    classColor = "gold";
  } else if (cgpa >= 6.5) {
    classification = "First Class";
    classColor = "blue";
  } else {
    classification = "Second Class";
    classColor = "red";
  }

  document.getElementById("result").innerHTML = `
    <h2>Your Result</h2>
    <p>CGPA: <strong>${cgpa}</strong></p>
    <p>Percentage: <strong>${percentage}%</strong></p>
    <p>Classification: <span class="${classColor}">${classification}</span></p>
  `;
  document.getElementById("result").style.display = "block";
}

function resetForm() {
  document.getElementById("semesterCount").value = "";
  document.getElementById("inputFields").innerHTML = "";
  document.getElementById("result").style.display = "none";
}
