// Step 1: Activity Data (Array)
let activities = [
  { id: 1, name: "Wake up Earlier", completed: false },
  { id: 2, name: "Exercise", completed: false },
  { id: 3, name: "Study", completed: false },
  { id: 4, name: "Practice Codeing", completed: false }
];

// Step 2: Select Elements
const list = document.getElementById("activityList");
const progressText = document.getElementById("progress");

// Step 3: Render Activities
function renderActivities() {
  list.innerHTML = "";

  activities.forEach(activity => {
    const li = document.createElement("li");

    // Activity Name
    li.textContent = activity.name;

    // Button
    const btn = document.createElement("button");
    btn.textContent = activity.completed ? "Completed" : "Mark Done";

    // Add class if completed
    if (activity.completed) {
      li.classList.add("completed");
    }

    // Button Click Event
    btn.onclick = () => {
      activity.completed = true;
      renderActivities(); // re-render UI
    };

    li.appendChild(btn);
    list.appendChild(li);
  });

  updateProgress();
}

// Step 4: Update Progress
function updateProgress() {
  const completedCount = activities.filter(a => a.completed).length;
  const total = activities.length;

  progressText.textContent = `${completedCount} out of ${total} activities completed`;
}

// Initial Render
renderActivities();