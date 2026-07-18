let num1, num2;

// --- LOGIKA GAME MEMBANDINGKAN ---
function generateNumbers() {
  // Generate angka dari -20 hingga 20
  num1 = Math.floor(Math.random() * 41) - 20;
  num2 = Math.floor(Math.random() * 41) - 20;

  document.getElementById("num1").innerText = num1;
  document.getElementById("num2").innerText = num2;

  const fb = document.getElementById("feedback");
  fb.innerText = "";
  fb.className = "feedback";
}

function checkAnswer(operator) {
  let isCorrect = false;

  if (operator === "<" && num1 < num2) {
    isCorrect = true;
  } else if (operator === "=" && num1 === num2) {
    isCorrect = true;
  } else if (operator === ">" && num1 > num2) {
    isCorrect = true;
  }

  const fb = document.getElementById("feedback");

  // Menghapus animasi sebelumnya agar bisa diputar ulang
  fb.classList.remove("correct", "wrong");
  void fb.offsetWidth; // trigger reflow

  if (isCorrect) {
    fb.innerText = "Wahh, jawaban kamu BENAR! Hebat! 🎉";
    fb.classList.add("correct");
  } else {
    fb.innerText = "Oops, kurang tepat. Ayo semangat coba lagi! 💪";
    fb.classList.add("wrong");
  }
}

// --- LOGIKA ANIMASI SCROLL ---
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(".fade-on-scroll");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Optional: observer.unobserve(entry.target) jika animasi hanya ingin 1x
        }
      });
    },
    {
      threshold: 0.15, // Animasi muncul ketika 15% elemen terlihat di layar
    },
  );

  animatedElements.forEach((el) => observer.observe(el));
}

// Menjalankan semua fungsi saat halaman pertama kali dibuka
window.onload = function () {
  generateNumbers();
  initScrollAnimations();
};
