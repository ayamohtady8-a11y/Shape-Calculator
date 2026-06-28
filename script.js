function showInputs(type) {
  const shape = document.getElementById("shape").value;
  const inputDiv = document.getElementById("inputFields");
  inputDiv.innerHTML = "";

  if (type === "area") {
    showAreaInputs(shape, inputDiv);
  } else if (type === "perimeter") {
    showPerimeterInputs(shape, inputDiv);
  } else if (type === "volume") {
    showVolumeInputs(shape, inputDiv);
  }
}

/* ------------------- AREA ------------------- */
// AREA Inputs
function showAreaInputs(shape, inputDiv) {
  switch (shape) {
    case "circle":
      inputDiv.innerHTML = `<input type="number" id="radius" placeholder="Enter radius">`;
      break;
    case "square":
      inputDiv.innerHTML = `<input type="number" id="side" placeholder="Enter side length">`;
      break;
    case "triangle":
      inputDiv.innerHTML = `
        <input type="number" id="base" placeholder="Enter base">
        <input type="number" id="height" placeholder="Enter height">
      `;
      break;
    case "rectangle":
      inputDiv.innerHTML = `
        <input type="number" id="length" placeholder="Enter length">
        <input type="number" id="width" placeholder="Enter width">
      `;
      break;
    case "cube":
      inputDiv.innerHTML = `<input type="number" id="side" placeholder="Enter side length">`;
      break;
  }
}

// AREA Calculation
function calculateArea() {
  const shape = document.getElementById("shape").value;
  const unit = document.getElementById("unit").value;
  let area = 0;

  switch (shape) {
    case "circle":
      const r = parseFloat(document.getElementById("radius").value);
      if (r > 0) area = Math.PI * Math.pow(r, 2);
      break;
    case "square":
      const s = parseFloat(document.getElementById("side").value);
      if (s > 0) area = Math.pow(s, 2);
      break;
    case "triangle":
      const b = parseFloat(document.getElementById("base").value);
      const h = parseFloat(document.getElementById("height").value);
      if (b > 0 && h > 0) area = 0.5 * b * h;
      break;
    case "rectangle":
      const l = parseFloat(document.getElementById("length").value);
      const w = parseFloat(document.getElementById("width").value);
      if (l > 0 && w > 0) area = l * w;
      break;
    case "cube":
      const side = parseFloat(document.getElementById("side").value);
      if (side > 0) area = 6 * Math.pow(side, 2);
      break;
  }

  const converted = area;
  if (area > 0) {
    document.getElementById("result").innerText = `Area = ${converted.toFixed(4)} ${unit}²`;
  } else {
    document.getElementById("result").innerText = "Please enter valid values.";
  }
}

/* ------------------- PERIMETER ------------------- */

// PERIMETER Inputs
function showPerimeterInputs(shape, inputDiv) {
  switch (shape) {
    case "circle":
      inputDiv.innerHTML = `<input type="number" id="radius" placeholder="Enter radius">`;
      break;
    case "square":
      inputDiv.innerHTML = `<input type="number" id="side" placeholder="Enter side length">`;
      break;
    case "triangle":
      inputDiv.innerHTML = `
        <input type="number" id="side1" placeholder="Enter side 1">
        <input type="number" id="side2" placeholder="Enter side 2">
        <input type="number" id="side3" placeholder="Enter side 3">
      `;
      break;
    case "rectangle":
      inputDiv.innerHTML = `
        <input type="number" id="length" placeholder="Enter length">
        <input type="number" id="width" placeholder="Enter width">
      `;
      break;
  }
}

// PERIMETER Calculation
function calculatePerimeter() {
  const shape = document.getElementById("shape").value;
  const unit = document.getElementById("unit").value;
  let perimeter = 0;

  switch (shape) {
    case "circle":
      const r = parseFloat(document.getElementById("radius").value);
      if (r > 0) perimeter = 2 * Math.PI * r;
      break;
    case "square":
      const s = parseFloat(document.getElementById("side").value);
      if (s > 0) perimeter = 4 * s;
      break;
    case "triangle":
      const a = parseFloat(document.getElementById("side1").value);
      const b = parseFloat(document.getElementById("side2").value);
      const c = parseFloat(document.getElementById("side3").value);
      if (a > 0 && b > 0 && c > 0) perimeter = a + b + c;
      break;
    case "rectangle":
      const l = parseFloat(document.getElementById("length").value);
      const w = parseFloat(document.getElementById("width").value);
      if (l > 0 && w > 0) perimeter = 2 * (l + w);
      break;
  }

  const converted = perimeter;
  if (perimeter > 0) {
    document.getElementById("result").innerText = `Perimeter = ${converted.toFixed(4)} ${unit}`;
  } else {
    document.getElementById("result").innerText = "Please enter valid values.";
  }
}

/* ------------------- VOLUME ------------------- */

// VOLUME Inputs
function showVolumeInputs(shape, inputDiv) {
  if (shape === "cube") {
    inputDiv.innerHTML = `<input type="number" id="cubeSide" placeholder="Enter cube side length">`;
  } else {
    inputDiv.innerHTML = `<p>Only cube is supported for volume calculation.</p>`;
  }
}

// VOLUME Calculation
function calculateVolume() {
  const shape = document.getElementById("shape").value;
  const unit = document.getElementById("unit").value;

  if (shape !== "cube") {
    document.getElementById("result").innerText = "Only cube is supported for volume calculation.";
    return;
  }

  const side = parseFloat(document.getElementById("cubeSide").value);
  if (side <= 0 || isNaN(side)) {
    document.getElementById("result").innerText = "Please enter a valid cube side.";
    return;
  }

  const volume = Math.pow(side, 3);
  const converted = volume;
  document.getElementById("result").innerText = `Volume = ${converted.toFixed(4)} ${unit}³`;
}
