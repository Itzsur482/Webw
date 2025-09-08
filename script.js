document.addEventListener("DOMContentLoaded", function () {
  const canvas = document.getElementById('sketchPad');
  const ctx = canvas.getContext('2d');

  const redBtn = document.getElementById('redBtn');
  const blueBtn = document.getElementById('blueBtn');
  const greenBtn = document.getElementById('greenBtn');
  const eraserBtn = document.getElementById('eraserBtn');
  const clearBtn = document.getElementById('clearBtn');
  const currentColorDisplay = document.getElementById('currentColor');

  // Drawing state
  let drawing = false;
  let lastX, lastY;
  let currentColor = '#000000'; // Start with black

  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = currentColor;

  function setColor(color, label) {
    currentColor = color;
    ctx.strokeStyle = color;
    currentColorDisplay.textContent = label;
  }

  redBtn.addEventListener('click', function () { setColor('#ff0000', 'Red'); });
  blueBtn.addEventListener('click', function () { setColor('#0000ff', 'Blue'); });
  greenBtn.addEventListener('click', function () { setColor('#00ff00', 'Green'); });
  eraserBtn.addEventListener('click', function () { setColor('#ffffff', 'White'); });

  clearBtn.addEventListener('click', function () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffffff'; // <-- Correct capitalization!
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setColor('#000000', 'Black');
  });

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }
  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clamp(clientX - rect.left, 0, canvas.width - 1),
      y: clamp(clientY - rect.top, 0, canvas.height - 1)
    };
  }

  canvas.addEventListener('mousedown', function(e){
    drawing = true;
    const pos = getPos(e);
    lastX = pos.x;
    lastY = pos.y;
  });

  canvas.addEventListener('mousemove', function(e){
    if (!drawing) return;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastX = pos.x;
    lastY = pos.y;
  });

  canvas.addEventListener('mouseup', function(){ drawing = false; });
  canvas.addEventListener('mouseout', function(){ drawing = false; });

  // Touch support (optional)
  canvas.addEventListener('touchstart', function(e){
    drawing = true;
    const pos = getPos(e);
    lastX = pos.x;
    lastY = pos.y;
  });
  canvas.addEventListener('touchmove', function(e){
    if (!drawing) return;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastX = pos.x;
    lastY = pos.y;
    e.preventDefault();
  });
  canvas.addEventListener('touchend', function(){ drawing = false; });
  canvas.addEventListener('touchcancel', function(){ drawing = false; });
});