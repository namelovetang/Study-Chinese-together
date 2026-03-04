document.addEventListener("DOMContentLoaded", function () {

  const lessons = document.querySelectorAll(".lesson");
  const progressText = document.getElementById("progress-text");
  const progressBar = document.getElementById("progress-bar");

  let completed = JSON.parse(localStorage.getItem("completedLessons")) || [];

  function updateProgress() {
    let percent = Math.round((completed.length / lessons.length) * 100);
    progressText.textContent = percent + "%";
    progressBar.style.width = percent + "%";
  }

  function lockLessons() {
    lessons.forEach(function(lesson, index) {

      const btn = lesson.querySelector("button");
      const lockText = lesson.querySelector(".lock-text");

      if (index === 0) return;

      if (!completed.includes(index - 1)) {
        lesson.classList.add("locked");
        btn.disabled = true;
        if(lockText) lockText.textContent = "🔒 ต้องเรียนบทก่อนหน้าให้จบก่อน";
      } else {
        lesson.classList.remove("locked");
        btn.disabled = false;
        if(lockText) lockText.textContent = "";
      }

    });
  }

  lockLessons();
  updateProgress();

});