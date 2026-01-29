function completeLesson(lessonNumber) {
    let completedLessons = localStorage.getItem("lessonsCompleted");
    completedLessons = completedLessons ? JSON.parse(completedLessons) : [];

    if (!completedLessons.includes(lessonNumber)) {
        completedLessons.push(lessonNumber);
        localStorage.setItem("lessonsCompleted", JSON.stringify(completedLessons));

        let progress = completedLessons.length * 20;
        localStorage.setItem("progress", progress);

        alert("Lesson " + lessonNumber + " completed!");
    } else {
        alert("Lesson already completed!");
    }

    updateProgress();
}

function updateProgress() {
    let progress = localStorage.getItem("progress") || 0;

    let bar = document.getElementById("progressBar");
    let text = document.getElementById("progressText");

    if (bar && text) {
        bar.value = progress;
        text.innerText = progress + "%";
    }
}

window.onload = updateProgress;
