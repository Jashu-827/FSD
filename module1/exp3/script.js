// Show slider value while moving the slider
function showRange() {
  document.getElementById("rangeValue").innerHTML =
    document.getElementById("testsPerWeek").value;
}

// Save survey data in localStorage as JSON
function saveSurvey() {
  var name = document.getElementById("name").value.trim();
  var year = document.getElementById("year").value;
  var testType = document.getElementById("testType").value;
  var perWeek = document.getElementById("testsPerWeek").value;
  var suggestions = document.getElementById("suggestions").value.trim();
  var msg = document.getElementById("msg");

  // collect checked weak subjects
  var weak = [];
  var boxes = document.querySelectorAll('input[name="weak"]:checked');
  for (var i = 0; i < boxes.length; i++) {
    weak.push(boxes[i].value);
  }

  // get selected difficulty
  var diff = document.querySelector('input[name="difficulty"]:checked');

  // basic check
  if (name === "" || year === "" || testType === "" || diff === null) {
    msg.innerHTML = "Please fill name, year, test type and difficulty";
    return false;
  }
  msg.innerHTML = "";

  // create one survey object
  var survey = {
    name: name,
    year: year,
    weakSubjects: weak,
    testType: testType,
    difficulty: diff.value,
    testsPerWeek: Number(perWeek),
    suggestions: suggestions
  };

  // read old data, add new data, save back as JSON string
  var data = JSON.parse(localStorage.getItem("jeeSurvey")) || [];
  data.push(survey);
  localStorage.setItem("jeeSurvey", JSON.stringify(data));

  alert("Thank you! Your survey is saved.");
  document.getElementById("surveyForm").reset();
  showRange();
  showData();
  return false;   // stops page from reloading
}

// Display stored JSON data on the page
function showData() {
  var data = JSON.parse(localStorage.getItem("jeeSurvey")) || [];
  document.getElementById("output").innerHTML = JSON.stringify(data, null, 2);
}

// Download stored data as a .json file
function downloadJSON() {
  var data = localStorage.getItem("jeeSurvey") || "[]";
  var blob = new Blob([data], { type: "application/json" });
  var link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "survey.json";
  link.click();
}

// Remove all stored data
function clearData() {
  localStorage.removeItem("jeeSurvey");
  showData();
}

// Show saved data when page opens
showData();