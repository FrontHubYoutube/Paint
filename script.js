const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const toolBtn = document.querySelectorAll(".tool");
const fillColor = document.querySelector("#fill-color");
const sizeSlider = document.querySelector("#size-slider");
const colorsBtn = document.querySelectorAll(".colors .option");
const colorPicker = document.querySelectorAll("#color-picker");
const clearCanvas = document.querySelector(".clear-canvas");
const saveImg = document.querySelector(".save-img");

let prevMouseX,
  snapshot,
  prevMouseY,
  isDrawing = false,
  selectedTool = "brush",
  selectedColor = "#000";
brushWidth = 5;
const setCanvasBackGround = () => {
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = selectedColor;
};
window.addEventListener("load", () => {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  setCanvasBackGround();
});

const drawing = (event) => {
  if (!isDrawing) return;
  ctx.putImageData(snapshot, 0, 0);
  switch (selectedTool) {
    case "brush":
      drawBrush(event);
      break;
    case "rectangle":
      drawRectangle(event);
      break;
    case "circle":
      drawCircle(event);
      break;
    case "triangle":
      drawTriangle(event);
      break;
    case "eraser":
      drawEraser(event);
      break;
  }
};

const drawBrush = (event) => {
  ctx.lineTo(event.offsetX, event.offsetY);
  ctx.stroke();
};
const drawEraser = (event) => {
  ctx.strokeStyle = "#fff";
  ctx.lineTo(event.offsetX, event.offsetY);
  ctx.stroke();
};

const drawRectangle = (event) => {
  if (!fillColor.checked) {
    return ctx.strokeRect(
      event.offsetX,
      event.offsetY,
      prevMouseX - event.offsetX,
      prevMouseY - event.offsetY
    );
  }
  ctx.fillRect(
    event.offsetX,
    event.offsetY,
    prevMouseX - event.offsetX,
    prevMouseY - event.offsetY
  );
};

const drawCircle = (event) => {
  ctx.beginPath();
  let radius = Math.sqrt(
    Math.pow(prevMouseX - event.offsetX, 2) +
      Math.pow(prevMouseY - event.offsetY, 2)
  );
  ctx.arc(prevMouseX, prevMouseY, radius, 0, 2 * Math.PI);
  fillColor.checked ? ctx.fill() : ctx.stroke();
};
const drawTriangle = (event) => {
  ctx.beginPath();
  ctx.moveTo(prevMouseX, prevMouseY);
  ctx.lineTo(event.offsetX, event.offsetY);
  ctx.lineTo(prevMouseX * 2 - event.offsetX, event.offsetY);
  ctx.closePath();
  fillColor.checked ? ctx.fill() : ctx.stroke();
};

const startDrawing = (event) => {
  prevMouseX = event.offsetX;
  prevMouseY = event.offsetY;
  isDrawing = true;
  isMouseDown = true;
  ctx.beginPath();
  ctx.lineWidth = brushWidth;
  ctx.fillStyle = selectedColor;
  ctx.strokeStyle = selectedColor;
  snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
};

const stopDrawing = () => {
  isDrawing = false;
};

toolBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".options .active").classList.remove("active");
    btn.classList.add("active");
    selectedTool = btn.id;
  });
});

sizeSlider.addEventListener("change", () => (brushWidth = sizeSlider.value));
colorsBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".options .selected").classList.remove("selected");
    btn.classList.add("selected");
    selectedColor = window
      .getComputedStyle(btn)
      .getPropertyValue("background-color");
  });
});

colorPicker.forEach((item) => {
  item.addEventListener("change", () => {
    item.parentElement.style.background = item.value;
    item.parentElement.click();
  });
});
clearCanvas.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  setCanvasBackGround();
});
saveImg.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = `${Date.now()}.png`;
  link.href = canvas.toDataURL();
  link.click();
});
canvas.addEventListener("mousemove", drawing);
canvas.addEventListener("mousedown", startDrawing);
canvas.addEventListener("mouseout", () => (isDrawing = false));
document.addEventListener("mouseup", stopDrawing);
