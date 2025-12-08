// 📦 Select Elements
const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");
const previewImage = document.getElementById("previewImage");
const progressBar = document.getElementById("progressBar");
const errorMsg = document.getElementById("errorMsg");
const gallery = document.getElementById("gallery");
const clearBtn = document.getElementById("clearBtn");
const themeToggle = document.getElementById("themeToggle");

// 🌙 Load Saved Theme
window.addEventListener("load", () => {
  const theme = localStorage.getItem("theme");
  if (theme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "🌞";
  }

  const storedImages = JSON.parse(localStorage.getItem("uploadedImages")) || [];
  storedImages.forEach(src => addToGallery(src));
});

// 🌓 Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");

  themeToggle.textContent = isLight ? "🌞" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

// 🖱️ Click to Open File Dialog
dropArea.addEventListener("click", () => fileInput.click());

// 📂 File Input Change
fileInput.addEventListener("change", (e) => handleFiles(e.target.files));

// 🧲 Drag & Drop Events
dropArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropArea.classList.add("dragover");
});

dropArea.addEventListener("dragleave", () => {
  dropArea.classList.remove("dragover");
});

dropArea.addEventListener("drop", (e) => {
  e.preventDefault();
  dropArea.classList.remove("dragover");
  handleFiles(e.dataTransfer.files);
});

// 🧠 Handle Files
function handleFiles(files) {
  const file = files[0];
  if (!file) return;

  const validTypes = ["image/jpeg", "image/png", "image/gif"];
  if (!validTypes.includes(file.type)) {
    showError("❌ Invalid file type! Only JPG, PNG, GIF allowed.");
    return;
  }

  errorMsg.textContent = "";
  const reader = new FileReader();

  reader.onload = () => {
    preview.style.display = "flex";
    previewImage.src = reader.result;
    simulateUpload(reader.result);
  };

  reader.readAsDataURL(file);
}

// 📊 Simulate Upload Progress
function simulateUpload(imageSrc) {
  let progress = 0;
  progressBar.style.width = "0%";

  const interval = setInterval(() => {
    progress += 10;
    progressBar.style.width = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);
      saveToLocal(imageSrc);
      addToGallery(imageSrc);
    }
  }, 200); // fake upload delay
}

// 💾 Save to localStorage
function saveToLocal(src) {
  const stored = JSON.parse(localStorage.getItem("uploadedImages")) || [];
  stored.push(src);
  localStorage.setItem("uploadedImages", JSON.stringify(stored));
}

// 🖼️ Add Image to Gallery
function addToGallery(src) {
  const img = document.createElement("img");
  img.src = src;
  gallery.appendChild(img);
}

// ⚠️ Display Error
function showError(message) {
  errorMsg.textContent = message;
  preview.style.display = "none";
  progressBar.style.width = "0%";
}

// 🗑️ Clear All Uploads
clearBtn.addEventListener("click", () => {
  localStorage.removeItem("uploadedImages");
  gallery.innerHTML = "";
  preview.style.display = "none";
  progressBar.style.width = "0%";
  errorMsg.textContent = "";
  alert("🗑️ All uploads cleared successfully!");
});
