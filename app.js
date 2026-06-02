/*
  Prototype Media Video Interaktif Berbasis Web
  Video ID sudah memakai link Anda: https://youtu.be/AMTD-kuhesM

  Catatan:
  - Timestamp pertanyaan memakai satuan detik.
  - Untuk uji cepat, checkpoint dibuat di detik 5, 12, dan 20.
  - Kalau video Anda lebih pendek dari 20 detik, ubah time menjadi 3, 6, 9.
*/

const VIDEO_ID = "AMTD-kuhesM";

const checkpoints = [
  {
    id: "q1",
    time: 5,
    question: "Apa fungsi utama prototype ini?",
    options: [
      "Menjadi website profil biasa",
      "Menguji apakah video dapat berhenti dan menampilkan pertanyaan",
      "Mengganti seluruh fungsi YouTube",
      "Menyimpan video langsung di GitHub"
    ],
    answer: 1,
    feedbackCorrect: "Benar. Prototype ini dibuat untuk membuktikan konsep video pause otomatis + pertanyaan interaktif.",
    feedbackWrong: "Belum tepat. Fokus prototype ini adalah menguji video pause otomatis dan pertanyaan interaktif."
  },
  {
    id: "q2",
    time: 12,
    question: "Mengapa video sebaiknya di-host di YouTube, bukan langsung di GitHub Pages?",
    options: [
      "Agar website lebih ringan dan video ditangani oleh platform streaming",
      "Agar siswa wajib login GitHub",
      "Agar file HTML tidak bisa dibuka",
      "Agar tampilan tidak responsif"
    ],
    answer: 0,
    feedbackCorrect: "Benar. YouTube menangani streaming video sehingga web statis tetap ringan.",
    feedbackWrong: "Kurang tepat. Alasan utamanya adalah performa: video streaming ditangani oleh YouTube."
  },
  {
    id: "q3",
    time: 20,
    question: "Fitur apa yang penting dalam media pembelajaran interaktif?",
    options: [
      "Teks sebanyak mungkin tanpa navigasi",
      "Pertanyaan tanpa feedback",
      "Interaksi, feedback, navigasi, dan evaluasi",
      "Animasi berat agar terlihat ramai"
    ],
    answer: 2,
    feedbackCorrect: "Benar. Media pembelajaran interaktif sebaiknya punya interaksi, feedback, navigasi, dan evaluasi.",
    feedbackWrong: "Belum tepat. Media interaktif perlu membantu belajar, bukan hanya terlihat ramai."
  }
];

let player;
let monitorInterval = null;
let currentCheckpoint = null;
let answered = new Set(JSON.parse(localStorage.getItem("answeredCheckpoints") || "[]"));
let score = Number(localStorage.getItem("interactiveScore") || "0");
let playerReady = false;

const readyStatus = document.getElementById("readyStatus");
const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("scoreText");
const questionModal = document.getElementById("questionModal");
const modalTitle = document.getElementById("modalTitle");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const feedbackBox = document.getElementById("feedbackBox");
const continueBtn = document.getElementById("continueBtn");
const resetBtn = document.getElementById("resetBtn");
const completeBox = document.getElementById("completeBox");
const finalScoreText = document.getElementById("finalScoreText");

window.onYouTubeIframeAPIReady = function () {
  player = new YT.Player("player", {
    videoId: VIDEO_ID,
    playerVars: {
      rel: 0,
      modestbranding: 1,
      playsinline: 1
    },
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange
    }
  });
};

function onPlayerReady() {
  playerReady = true;
  readyStatus.textContent = "Player siap. Klik play pada video.";
  updateProgress();
}

function onPlayerStateChange(event) {
  if (event.data === YT.PlayerState.PLAYING) {
    startMonitoring();
  } else {
    stopMonitoring();
  }

  if (event.data === YT.PlayerState.ENDED) {
    showComplete();
  }
}

function startMonitoring() {
  stopMonitoring();

  monitorInterval = setInterval(() => {
    if (!playerReady || typeof player.getCurrentTime !== "function") return;

    const currentTime = player.getCurrentTime();

    const nextCheckpoint = checkpoints.find((checkpoint) => {
      return currentTime >= checkpoint.time && !answered.has(checkpoint.id);
    });

    if (nextCheckpoint) {
      currentCheckpoint = nextCheckpoint;
      player.pauseVideo();
      showQuestion(nextCheckpoint);
    }
  }, 400);
}

function stopMonitoring() {
  if (monitorInterval) {
    clearInterval(monitorInterval);
    monitorInterval = null;
  }
}

function showQuestion(checkpoint) {
  modalTitle.textContent = `Pertanyaan pada detik ${checkpoint.time}`;
  questionText.textContent = checkpoint.question;
  feedbackBox.className = "feedback hidden";
  feedbackBox.textContent = "";
  continueBtn.disabled = true;
  answerOptions.innerHTML = "";

  checkpoint.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.addEventListener("click", () => chooseAnswer(index, button));
    answerOptions.appendChild(button);
  });

  questionModal.classList.remove("hidden");
}

function chooseAnswer(index, selectedButton) {
  if (!currentCheckpoint) return;

  const allButtons = Array.from(answerOptions.querySelectorAll("button"));
  allButtons.forEach((button) => {
    button.disabled = true;
  });

  const isCorrect = index === currentCheckpoint.answer;

  if (isCorrect) {
    selectedButton.classList.add("correct");
    feedbackBox.className = "feedback correct";
    feedbackBox.textContent = currentCheckpoint.feedbackCorrect;
    score += 10;
  } else {
    selectedButton.classList.add("wrong");
    allButtons[currentCheckpoint.answer].classList.add("correct");
    feedbackBox.className = "feedback wrong";
    feedbackBox.textContent = currentCheckpoint.feedbackWrong;
  }

  answered.add(currentCheckpoint.id);
  saveProgress();
  updateProgress();
  continueBtn.disabled = false;
}

continueBtn.addEventListener("click", () => {
  questionModal.classList.add("hidden");
  currentCheckpoint = null;

  if (playerReady && typeof player.playVideo === "function") {
    player.playVideo();
  }
});

resetBtn.addEventListener("click", () => {
  answered = new Set();
  score = 0;
  localStorage.removeItem("answeredCheckpoints");
  localStorage.removeItem("interactiveScore");
  completeBox.classList.add("hidden");
  updateProgress();

  if (playerReady && typeof player.seekTo === "function") {
    player.seekTo(0, true);
    player.pauseVideo();
  }

  alert("Progress direset. Putar ulang video untuk menguji dari awal.");
});

function saveProgress() {
  localStorage.setItem("answeredCheckpoints", JSON.stringify(Array.from(answered)));
  localStorage.setItem("interactiveScore", String(score));
}

function updateProgress() {
  const total = checkpoints.length;
  const done = answered.size;

  scoreText.textContent = score;
  progressText.textContent = `${done} dari ${total} pertanyaan video telah dijawab.`;

  if (done === total) {
    progressText.textContent = `Semua pertanyaan video telah dijawab. Skor sementara: ${score}.`;
  }
}

function showComplete() {
  completeBox.classList.remove("hidden");
  finalScoreText.textContent = `Skor interaksi video Anda: ${score} dari ${checkpoints.length * 10}.`;
  updateProgress();
}

document.querySelectorAll(".simple-quiz").forEach((quiz) => {
  const correctAnswer = quiz.dataset.answer;
  const feedback = quiz.querySelector(".simple-feedback");

  quiz.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const choice = button.dataset.choice;
      if (choice === correctAnswer) {
        feedback.textContent = "Benar. Feedback membantu siswa memahami alasan jawabannya.";
        feedback.style.color = "#166534";
      } else {
        feedback.textContent = "Kurang tepat. Jawaban yang benar adalah B.";
        feedback.style.color = "#991b1b";
      }
    });
  });
});
