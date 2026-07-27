let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
let editIndex = -1;

const form = document.getElementById("feedbackForm");
const email = document.getElementById("email");
const category = document.getElementById("category");
const comment = document.getElementById("comment");

const feedbackList = document.getElementById("feedbackList");
const totalFeedback = document.getElementById("totalFeedback");

const searchEmail = document.getElementById("searchEmail");
const filterCategory = document.getElementById("filterCategory");
const filterRating = document.getElementById("filterRating");
const sortFeedback = document.getElementById("sortFeedback");

function getRating() {
    const ratings = document.getElementsByName("rating");
    for (let r of ratings) {
        if (r.checked) {
            return Number(r.value);
        }
    }
    return 1;
}

function setRating(value) {
    const ratings = document.getElementsByName("rating");
    ratings.forEach(r => {
        r.checked = Number(r.value) === Number(value);
    });

}

function saveData() {
    localStorage.setItem(
        "feedbacks",
        JSON.stringify(feedbacks)
    );
}

function updateTotal() {
    totalFeedback.textContent = feedbacks.length;
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (
        email.value.trim() === "" ||
        category.value === "" ||
        comment.value.trim() === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    const feedback = {
        email: email.value.trim(),
        category: category.value,
        rating: getRating(),
        comment: comment.value.trim(),
        date: new Date().toLocaleString()
    };

    if (editIndex !== -1) {
        feedbacks[editIndex] = feedback;
        editIndex = -1;
        document.getElementById("submitBtn").innerHTML =
            '<i class="fa-solid fa-paper-plane"></i> Submit Feedback';
    }
    else {
        feedbacks.push(feedback);
    }

    saveData();
    displayFeedback();
    form.reset();
    setRating(1);
});

function displayFeedback(list = feedbacks) {
    feedbackList.innerHTML = "";
    if (list.length === 0) {
        feedbackList.innerHTML = `
        <div class="empty-message">
            <i class="fa-solid fa-face-frown"></i>
            <h2>No Feedback Found</h2>
            <p>Submit feedback to see it here.</p>
        </div>
        `;
        updateTotal();
        return;
    }

    list.forEach((item, index) => {
        feedbackList.innerHTML += `
        <div class="feedback-card">
            <h3>${item.email}</h3>
            <p>
                <strong>Category :</strong>
                ${item.category}
            </p>
            <p>
                <strong>Rating :</strong>
                <span class="rating-badge">
                    ${"⭐".repeat(item.rating)}
                </span>
            </p>
            <p>
                <strong>Comment :</strong>
                ${item.comment}
            </p>
            <p class="date">
                ${item.date}
            </p>
            <div class="action-buttons">
                <button
                    class="edit-btn"
                    onclick="editFeedback(${index})">
                    Edit
                </button>
                <button
                    class="delete-btn"
                    onclick="deleteFeedback(${index})">
                    Delete
                </button>
            </div>
        </div>
        `;
    });

    updateTotal();
}

displayFeedback();

function deleteFeedback(index) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this feedback?"
    );
    if (!confirmDelete) {
        return;
    }

    feedbacks.splice(index, 1);
    saveData();
    applyFilters();
}

function editFeedback(index) {
    const item = feedbacks[index];
    email.value = item.email;
    category.value = item.category;
    comment.value = item.comment;
    setRating(item.rating);
    editIndex = index;

    document.getElementById("submitBtn").innerHTML =
        '<i class="fa-solid fa-pen"></i> Update Feedback';
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function applyFilters() {
    let filtered = [...feedbacks];
    const searchValue = searchEmail.value
        .trim()
        .toLowerCase();

    if (searchValue !== "") {
        filtered = filtered.filter(item =>
            item.email
                .toLowerCase()
                .includes(searchValue)
        );
    }

    if (filterCategory.value !== "All") {
        filtered = filtered.filter(item =>
            item.category === filterCategory.value
        );
    }

    if (filterRating.value !== "All") {
        filtered = filtered.filter(item =>
            item.rating === Number(filterRating.value)
        );
    }

    switch (sortFeedback.value) {
        case "highest":
            filtered.sort((a, b) =>
                b.rating - a.rating
            );
            break;

        case "lowest":
            filtered.sort((a, b) =>
                a.rating - b.rating
            );
            break;

        case "oldest":
            filtered.reverse();
            break;

        case "newest":
        default:
            break;
    }

    displayFeedback(filtered);
}

searchEmail.addEventListener(
    "keyup",
    applyFilters
);

filterCategory.addEventListener(
    "change",
    applyFilters
);

filterRating.addEventListener(
    "change",
    applyFilters
);

sortFeedback.addEventListener(
    "change",
    applyFilters
);

displayFeedback();