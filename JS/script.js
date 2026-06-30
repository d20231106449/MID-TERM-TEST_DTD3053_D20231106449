let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("active");
}

function addTask() {
  const subjectInput = document.getElementById("subjectInput");
  const taskInput = document.getElementById("taskInput");
  const errorMessage = document.getElementById("errorMessage");

  const subject = subjectInput.value.trim();
  const task = taskInput.value.trim();

  if (subject === "" || task === "") {
    errorMessage.textContent = "Please fill in both subject and task.";
    return;
  }

  const newTask = {
    id: Date.now(),
    subject: subject,
    task: task
  };

  tasks.push(newTask);
  localStorage.setItem("studyTasks", JSON.stringify(tasks));

  subjectInput.value = "";
  taskInput.value = "";
  errorMessage.textContent = "";

  displayTasks();
}

function displayTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = "<p style='text-align:center; color:#555;'>No study task added yet.</p>";
    return;
  }

  tasks.forEach(function(item) {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task-item";

    taskDiv.innerHTML = `
      <div>
        <h4>${item.subject}</h4>
        <p>${item.task}</p>
      </div>
      <button class="delete-btn" onclick="deleteTask(${item.id})">Delete</button>
    `;

    taskList.appendChild(taskDiv);
  });
}

function deleteTask(id) {
  tasks = tasks.filter(function(item) {
    return item.id !== id;
  });

  localStorage.setItem("studyTasks", JSON.stringify(tasks));
  displayTasks();
}

function submitForm(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formStatus = document.getElementById("formStatus");

  if (name === "" || email === "" || message === "") {
    formStatus.style.color = "red";
    formStatus.textContent = "Please complete all fields.";
    return;
  }

  formStatus.style.color = "green";
  formStatus.textContent = "Thank you! Your message has been submitted successfully.";

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
}

displayTasks();