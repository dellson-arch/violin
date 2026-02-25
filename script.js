function playSound(note, octave) {

  const safeNote = note.replace("#", "s");

  const path = `sounds/${safeNote}${octave}.mp3`;

  console.log("Trying to load:", path);

  const audio = new Audio(path);
  audio.play();
}

// Click
document.querySelectorAll(".key").forEach((key) => {
  key.addEventListener("click", () => {

    const note = key.dataset.note;
    const octave = key.dataset.octave;

    console.log("Note:", note, "Octave:", octave);

    playSound(note, octave);

  });
});

// Keyboard
document.addEventListener("keydown", function (event) {

  const key = event.key.toLowerCase();

  if (key === "a") playSound("C", "1");
  else if (key === "w") playSound("C#", "1");
  else if (key === "s") playSound("D", "1");
  else if (key === "e") playSound("D#", "1");
  else if (key === "d") playSound("E", "1");
  else if (key === "f") playSound("F", "1");
  else if (key === "t") playSound("F#", "1");
  else if (key === "g") playSound("G", "1");
  else if (key === "y") playSound("G#", "1");
  else if (key === "h") playSound("A", "1");
  else if (key === "u") playSound("A#", "1");
  else if (key === "j") playSound("B", "1");

  // octave 2
  else if (key === "k") playSound("C", "2");
  else if (key === "o") playSound("C#", "2");
  else if (key === "l") playSound("D", "2");

});