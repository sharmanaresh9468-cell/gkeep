let notes = [];

const savedNotes = localStorage.getItem("notes");

if (savedNotes) {
    notes = JSON.parse(savedNotes);
}

const title = document.getElementById("title");
const note = document.getElementById("note");
const addBtn = document.getElementById("add-btn");
const notesContainer = document.querySelector(".notes-container");
const pinnedContainer = document.querySelector(".pinned-notes");
const search = document.getElementById("search");


function displayNote(titleText, noteText, index,pinned) {


    const newNote = document.createElement("div");

    newNote.classList.add("note");

    newNote.innerHTML = `
        <h3>${titleText}</h3>
        <p>${noteText}</p>

        <button class="pin-btn">📌</button>
        <button class="delete-btn">Delete</button>
    `;
    
    const pinBtn = newNote.querySelector(".pin-btn");
const deleteBtn = newNote.querySelector(".delete-btn");

pinBtn.addEventListener("click", function () {

    if (notes[index].pinned === false) {

        notes[index].pinned = true;
        pinnedContainer.appendChild(newNote);

    } else {

        notes[index].pinned = false;
        notesContainer.appendChild(newNote);

    }

    localStorage.setItem("notes", JSON.stringify(notes));

});

deleteBtn.addEventListener("click", function () {

    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));

    newNote.remove();

});

if (pinned) {
    pinnedContainer.appendChild(newNote);
} else {
    notesContainer.appendChild(newNote);
}
}



notes.forEach(function(item,index) {
    displayNote(item.title, item.note, index, item.pinned);
});


addBtn.addEventListener("click", function () {

    if (title.value === "" && note.value === "") {
    alert("Please enter Title or Note");
    return;
}
    notes.push({
    title : title.value,
    note: note.value,
    pinned: false
    });

    localStorage.setItem("notes", JSON.stringify(notes));

    displayNote(title.value,note.value , notes.length -1,false);

    title.value ="";
    note.value ="";
});

search.addEventListener("input", function () {

    const allNotes = document.querySelectorAll(".note");
    allNotes.forEach(function(item){
       if (item.innerText.toLowerCase().includes(search.value.toLowerCase())) {
    item.style.display = "block";
} else {
    item.style.display = "none";
}
    });

});