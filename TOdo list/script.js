
let inp = document.getElementById("inp");
let text = document.querySelector(".text");

function ADD() {
    if (inp.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    let newTask = document.createElement("p");
    newTask.innerHTML = `${inp.value} <span onclick="deleteTask(this)">❌</span>`;

    text.appendChild(newTask);
    inp.value = ""; // Clear input
}

function deleteTask(el) {
    el.parentElement.remove();
}
