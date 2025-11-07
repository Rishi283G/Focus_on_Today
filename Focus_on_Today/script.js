const checkBoxList = document.querySelectorAll(".custom-checkbox");
const inputFields = document.querySelectorAll(".goal-input");
const goalContainer = document.querySelector(".goal-container");
const errorLabel = document.querySelector(".error-label");
const progressValue = document.querySelector(".progress-value");
const progressBar = document.querySelector(".progress-bar");
const progressLabel = document.querySelector(".progress-label");
const allQuotes = [
  `Raise the bar by committing to your goals.`,
  `Well begun is half done.`,
  `just a step away, keep going!`,
  `Whoa! you just completed all the goals, time for chill :D`,
];
const allGoals = JSON.parse(localStorage.getItem(`allGoals`)) || {};



let completedGoalsCount = Object.values(allGoals).filter((goal) => goal.completed).length;
progressValue.style.width = `${(completedGoalsCount / inputFields.length) * 100}%`;
  progressValue.firstElementChild.innerHTML = `<span>${completedGoalsCount}/${inputFields.length}Completed</span>`;
progressLabel.innerHTML = allQuotes[completedGoalsCount];


checkBoxList.forEach((checkbox) => {
  checkbox.addEventListener("click", () => {
    const allFieldsFilled = [...inputFields].every(function (input) {
      return input.value;
    });

    if (allFieldsFilled) {
checkbox.parentElement.classList.toggle("completed");

const inputId = checkbox.nextElementSibling.id;
allGoals[inputId].completed = !allGoals[inputId].completed;

// Now recalculate progress after toggling
completedGoalsCount = Object.values(allGoals).filter((goal) => goal.completed).length;

//  Then update the progress Bar 
   progressValue.style.width = `${(completedGoalsCount /inputFields.length) * 100}%`;
  progressValue.firstElementChild.innerHTML = `<span>${completedGoalsCount}/${inputFields.length}Completed</span>`;
  progressLabel.innerHTML = allQuotes[completedGoalsCount];
 localStorage.setItem("allGoals", JSON.stringify(allGoals));
    
    } else {
      progressBar.classList.add(`show-error`);
      setTimeout(() => {
        progressBar.classList.remove(`show-error`);
      }, 5000);
    }
  });
});


inputFields.forEach((input) => {
  if(allGoals[input.id]){
input.value = allGoals[input.id].name;
  }

if(allGoals[input.id] && allGoals[input.id].completed){
  input.parentElement.classList.add("completed");
}

  input.addEventListener("focus", () => {
    progressBar.classList.remove(`show-error`);
  });

  
input.addEventListener("input", (e) => {

  if( allGoals[input.id] &&allGoals[input.id].completed){
  input.value = allGoals[input.id].name;
  return;
}

if(allGoals[input.id]){
  allGoals[input.id].name = input.value;
}else{
  allGoals[input.id] = {
    name: input.value,
    completed: false,
  };
}
 localStorage.setItem("allGoals", JSON.stringify(allGoals));
});
});





