document.getElementById("replaceAudio").addEventListener("change", function () {
  document.getElementById("audioInput").disabled = !this.checked;
});

function processLooping() {
  const video = document.getElementById("videoInput").files[0];
  const method = document.querySelector('input[name="loopMethod"]:checked').value;
  const replaceAudio = document.getElementById("replaceAudio").checked;
  const audio = document.getElementById("audioInput").files[0];
  const duration = document.getElementById("videoDuration").value;
  const outputPath = document.getElementById("outputLocation").value;

  let status = document.getElementById("status");

  if (!video) {
    status.textContent = "Status: Silakan pilih video terlebih dahulu.";
    status.style.color = "red";
    return;
  }

  if (replaceAudio && !audio) {
    status.textContent = "Status: Anda mencentang 'Ganti Audio' tetapi belum memilih file audio.";
    status.style.color = "red";
    return;
  }

  if (!outputPath.trim()) {
    status.textContent = "Status: Silakan isi lokasi penyimpanan hasil.";
    status.style.color = "red";
    return;
  }

  status.textContent = "Status: Memproses looping video...";
  status.style.color = "blue";

  setTimeout(() => {
    status.textContent = `Status: Looping selesai! Metode: ${method}, Durasi: ${duration} menit.`;
    status.style.color = "green";
  }, 2000); // simulasi proses
}