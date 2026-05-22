
const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});


let count = 0;

const countText = document.getElementById("count");

document.getElementById("increase").addEventListener("click", () => {
  count++;
  countText.textContent = count;
});

document.getElementById("decrease").addEventListener("click", () => {
  count--;
  countText.textContent = count;
});

document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  countText.textContent = count;
});

const toggleBtn = document.getElementById("toggleText");
const message = document.getElementById("message");

toggleBtn.addEventListener("click", () => {
  message.classList.toggle("hidden");

  if (message.classList.contains("hidden")) {
    toggleBtn.textContent = "Show Message";
  } else {
    toggleBtn.textContent = "Hide Message";
  }
});


const image = document.getElementById("image");

document.getElementById("changeImage").addEventListener("click", () => {
  if (
    image.src.includes(
      "1506744038136-46273834b3fb"
    )
  ) {
    image.src =
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee";
  } else {
    image.src =
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb";
  }
});