const apiURL = "http://localhost:3000";

async function loadHabits() {
    const res = await fetch(`${apiURL}/habits`);
    const habits = await res.json();
    const list = document.getElementById('habitList');
    list.innerHTML = '';

    habits.forEach(habit => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${habit.name}</strong> - Streak: ${habit.streak} days
            <button onclick="markComplete('${habit._id}')">Mark Complete</button>
        `;
        list.appendChild(li);
    });
}

async function addHabit() {
    const name = document.getElementById('habitInput').value;
    if (!name) return alert("Please enter a habit");

    await fetch(`${apiURL}/habits`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
    });

    document.getElementById('habitInput').value = '';
    loadHabits();
}

async function markComplete(id) {
    await fetch(`${apiURL}/habits/${id}`, { method: "PUT" });
    loadHabits();
}

loadHabits();
