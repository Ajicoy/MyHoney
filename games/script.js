// --- Touch / Analog Control Logic ---
const joystickBase = document.getElementById("joystickBase");
const joystickStick = document.getElementById("joystickStick");

let isDragging = false;
let touchId = null;

const maxDistance = 35; // Batas dorong joystick dari pusat

function handleTouchStart(e) {
  startBackgroundSound();
  if (isDragging) return;

  const touch = e.changedTouches[0];
  touchId = touch.identifier;
  isDragging = true;
  updateJoystick(touch.clientX, touch.clientY);
}

function handleTouchMove(e) {
  if (!isDragging) return;

  for (let i = 0; i < e.changedTouches.length; i++) {
    if (e.changedTouches[i].identifier === touchId) {
      updateJoystick(e.changedTouches[i].clientX, e.changedTouches[i].clientY);
      break;
    }
  }
}

function handleTouchEnd(e) {
  if (!isDragging) return;

  for (let i = 0; i < e.changedTouches.length; i++) {
    if (e.changedTouches[i].identifier === touchId) {
      isDragging = false;
      touchId = null;
      // Kembalikan joystick ke tengah
      joystickStick.style.transform = `translate(0px, 0px)`;
      break;
    }
  }
}

function updateJoystick(clientX, clientY) {
  const rect = joystickBase.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  let deltaX = clientX - centerX;
  let deltaY = clientY - centerY;

  const distance = Math.hypot(deltaX, deltaY);

  if (distance > maxDistance) {
    const angle = Math.atan2(deltaY, deltaX);
    deltaX = Math.cos(angle) * maxDistance;
    deltaY = Math.sin(angle) * maxDistance;
  }

  // Geser visual stick
  joystickStick.style.transform = `translate(${deltaX}px, ${deltaY}px)`;

  // Tentukan arah berdasarkan input analog jika digerakkan cukup jauh
  if (distance > 12) {
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) trySetDirection(1, 0);  // Kanan
      else trySetDirection(-1, 0);           // Kiri
    } else {
      if (deltaY > 0) trySetDirection(0, 1);  // Bawah
      else trySetDirection(0, -1);          // Atas
    }
  }
}

// Pasang Event Listeners Touch untuk HP
joystickBase.addEventListener("touchstart", handleTouchStart, { passive: false });
window.addEventListener("touchmove", handleTouchMove, { passive: false });
window.addEventListener("touchend", handleTouchEnd);
window.addEventListener("touchcancel", handleTouchEnd);