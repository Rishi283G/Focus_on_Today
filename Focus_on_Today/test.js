


checkBoxList.forEach((checkbox) => {
  checkbox.addEventListener("click", () => {
    const allFieldsFilled = [...inputFields].every((input) => input.value);

    if (allFieldsFilled) {
      checkbox.parentElement.classList.toggle("completed");

      const inputId = checkbox.nextElementSibling.id;
      allGoals[inputId].completed = !allGoals[inputId].completed;

      // 🔹 Now recalculate progress AFTER toggling
      completedGoalsCount = Object.values(allGoals).filter((goal) => goal.completed).length;

      // 🔹 Then update the progress bar
      progressValue.style.width = `${(completedGoalsCount / 3) * 100}%`;
      progressValue.firstElementChild.innerHTML = `<span>${completedGoalsCount}/3 Completed</span>`;

      localStorage.setItem("allGoals", JSON.stringify(allGoals));
    } else {
      progressBar.classList.add("show-error");
      setTimeout(() => progressBar.classList.remove("show-error"), 5000);
    }
  });
});
