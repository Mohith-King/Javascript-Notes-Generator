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

  savebtn.addEventListener("click", () => [savedNotes()]);

  delbtn.addEventListener("click", () => {
    note.remove();
    localStorage.clear();
  });

  note.append(noteInput);
  note.append(mainbtn);
  mainbtn.append(savebtn);
  mainbtn.append(delbtn);
  note.prepend(titleInput);
  notesContainer.append(note);
});

// let noted = [];

function savedNotes() {
  const titleInput = document.querySelector(".title").value.trim();
  const descInput = document.querySelector(".desc").value.trim();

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
    body: JSON.stringify({ title: titleInput, Desc: descInput }),
  })
    .then((res) => res.json())
    .then((data) => alert("Successfully Submitted 🚀"));

}


