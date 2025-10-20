let input = document.getElementById('noteinput')
let btn = document.getElementById("addbtn");
let container = document.getElementById("notes");
let notes = [] ;

document.addEventListener('DOMContentLoaded', function() {
    localnotesfromstorage();
    displaynote();
})

btn.addEventListener("click", function(e) {
    add();
})

input.addEventListener("keypress", function(e) {
    if (e.key == "Enter") {
        add(); 
    }
})

function add()  {
    const notetext = input.value.trim() 
    if (notetext === "") {
        alert("please enter a note title");
        return ;
    }
    const duplicate = notes.some(note => note.title.toLowerCase() === notetext.toLowerCase());
    if (duplicate) {
        alert("this note already exists!");
        return ;
    }

    const note = {
        id: Date.now(),
        title: notetext,
        content: "",
        createdat: new Date().toLocaleString()
    };
    notes.push(note);
    savenotestorage();
    displaynote();
    input.value="";
    input.focus();
}

function displaynote() {
    const notecontainer = document.getElementById('notes')
    notecontainer.innerHTML = ""  
    if (notes.length === 0 ) {
        notecontainer.innerHTML = '<p> no notes yet please add your first note </p>';
        return ;
    }
    notes.forEach(element => {
        let div = document.createElement("div");
        div.className = "note-item";
        div.textContent = element.title ;
        let deletebtn = document.createElement("button");
        deletebtn.textContent = "Delete";
        deletebtn.className = "delete-btn";
        deletebtn.addEventListener('click',function() {
            deletenote(element.id);
        })
        div.appendChild(deletebtn);
        notecontainer.appendChild(div);
    });
}

function deletenote(id) {
    if (confirm("Are you sure you want to delete this note?")) {
        notes = notes.filter(note => note.id !== id);
        displaynote();
        savenotestorage();
    }
}

function savenotestorage() {
    localStorage.setItem('notes',JSON.stringify(notes));
}

function localnotesfromstorage() {
   const storedNotes = localStorage.getItem('notes');
   if (storedNotes) {
    notes = JSON.parse(storedNotes);
   } 
}