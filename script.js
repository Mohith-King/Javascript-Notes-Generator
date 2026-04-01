let addNote = document.getElementById("addNote");
let notesContainer = document.getElementById("notesContainer");

addNote.addEventListener("click", () => {
  const note = document.createElement("div");
  note.classList.add("note");

  const mainbtn = document.createElement("div");
  mainbtn.classList.add("mainbtn");

  const savebtn = document.createElement("button");
  savebtn.classList.add("savebtn");
  savebtn.innerHTML = `<i class="ri-save-2-line"></i>`;

  const delbtn = document.createElement("button");
  delbtn.classList.add("delbtn");
  delbtn.innerHTML = ` <i class="ri-delete-bin-line"></i>`;

  //   description
  const noteInput = document.createElement("textarea");
  noteInput.classList.add("desc");
  noteInput.placeholder = "Enter Your Notes";

  //   title input
  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.placeholder = "Enter Your Title";
  titleInput.classList.add("title");

  let inputValues = [];
  noteInput.addEventListener("input", (e) => {
    inputValues = e.target.value;
  });

  savebtn.addEventListener("click", () => savedNotes(note));

  delbtn.addEventListener("click", () => {
    note.remove();
  });

  note.append(noteInput);
  note.append(mainbtn);
  mainbtn.append(savebtn);
  mainbtn.append(delbtn);
  note.prepend(titleInput);
  notesContainer.append(note);
});

// let noted = [];

function savedNotes(note) {
  const titleInput = note.querySelector(".title").value.trim();
  const descInput = note.querySelector(".desc").value.trim();

  if (!titleInput || !descInput) {
    alert("Please Enter Your Data");
    return;
  }

  let entireData = { titleInput, descInput };

  fetch("http://localhost:3000/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title: titleInput, desc: descInput }),
  })
    .then((res) => res.json())
    .then((data) => alert("Successfully Submitted 🚀"));
}

// it shows on the UIgit 

function renderNote(noteData) {
  const note = document.createElement("div");
  note.classList.add("note");

  const mainbtn = document.createElement("div");
  mainbtn.classList.add("mainbtn");

  const savebtn = document.createElement("button");
  savebtn.classList.add("savebtn");
  savebtn.innerHTML = `<i class="ri-save-2-line"></i>`;

  const delbtn = document.createElement("button");
  delbtn.classList.add("delbtn");
  delbtn.innerHTML = `<i class="ri-delete-bin-line"></i>`;

  const noteInput = document.createElement("textarea");
  noteInput.classList.add("desc");
  noteInput.value = noteData.desc;

  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.classList.add("title");
  titleInput.value = noteData.title;

  // Delete from UI + DB
  delbtn.addEventListener("click", () => {
    fetch(`http://localhost:3000/users/${noteData.id}`, {
      method: "DELETE",
    }).then(() => note.remove());
  });

  // Save (update)
  savebtn.addEventListener("click", () => {
    const updatedData = {
      title: titleInput.value.trim(),
      desc: noteInput.value.trim(),
    };

    fetch(`http://localhost:3000/users/${noteData.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    }).then(() => alert("Updated ✅"));
  });

  note.append(titleInput, noteInput, mainbtn);
  mainbtn.append(savebtn, delbtn);

  document.getElementById("notesContainer").append(note);
}


function loadNotes() {
  fetch("http://localhost:3000/users")
    .then((res) => res.json())
    .then((data) => {
      data.forEach((note) => renderNote(note));
    });
}

window.addEventListener("DOMContentLoaded", loadNotes);