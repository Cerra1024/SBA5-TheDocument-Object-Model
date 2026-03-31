const postForm = document.getElementById("postForm");
const postTitle = document.getElementById("postTitle");
const postContent = document.getElementById("postContent");
const titleError = document.getElementById("titleError");
const contentError = document.getElementById("contentError");
const postsContainer = document.getElementById("postsContainer");

let posts = [];
let editPostId = null; 

window.addEventListener("DOMContentLoaded", () => {
  const storedPosts = localStorage.getItem("posts");
  if (storedPosts) {
    posts = JSON.parse(storedPosts);
    renderPosts();
  }
});

function renderPosts() {
  postsContainer.innerHTML = ""; // Clear existing posts

  posts.forEach(post => {
    const postDiv = document.createElement("div");
    postDiv.classList.add("post");
    postDiv.dataset.id = post.id;

    postDiv.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <button class="editBtn">Edit</button>
      <button class="deleteBtn">Delete</button>
    `;

    postsContainer.appendChild(postDiv);
  });
}

function validateForm() {
  let isValid = true;

  if (!postTitle.value.trim()) {
    titleError.textContent = "Title is required";
    isValid = false;
  } else {
    titleError.textContent = "";
  }

  if (!postContent.value.trim()) {
    contentError.textContent = "Content is required";
    isValid = false;
  } else {
    contentError.textContent = "";
  }

  return isValid;
}
