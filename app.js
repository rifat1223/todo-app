const delete_task_button = document.querySelectorAll(".delete");
const task_input_button = document.querySelector(".input-section input");
const add_task_button = document.querySelector(".add-btn");
const task_list_button = document.querySelector(".task-list ul");
const completed_task_button = document.querySelectorAll(".completed");

// add task
add_task_button.addEventListener("click", () => {
  const task_iteam_data = task_input_button.value.trim();
  if (task_iteam_data === "") {
    alert("input field cannot be empty");
    return;
  }

  const li = document.createElement("li");
  li.textContent = task_iteam_data + " ";
  task_list_button.appendChild(li);
});

//delete
// delete_task_button.forEach((button) => {});

//complete
// completed_task_button.forEach((button) => {});
