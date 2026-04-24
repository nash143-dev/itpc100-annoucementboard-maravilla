function postAnnouncement() {
  const input = document.getElementById("messageInput").value;
  const outputBox = document.getElementById("outputBox");

  if (input.trim() !== "") {
    outputBox.innerText = input;
    outputBox.classList.remove("empty");
    outputBox.classList.add("show");
  } else {
    outputBox.innerText = "⚠️ Please type something before posting!";
    outputBox.classList.add("error");
  }
}
