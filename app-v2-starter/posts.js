// Showing the list of posts.

function createElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function createButton(text, className, onClick) {
  const button = createElement("button", text);
  button.type = "button";
  button.className = className;
  button.addEventListener("click", onClick);
  return button;
}
function getFavorites() {
  return JSON.parse(localStorage.getItem("favoritePosts")) || [];
}//retrieves favorite post IDs from localStorage
function saveFavorites(favorites) {
  localStorage.setItem("favoritePosts", JSON.stringify(favorites));
}//saved even after refreshing the page.
function addTofav(id) {
  let favor = getFavorites();
  if (favor.includes(id)) {
    favor = favor.filter((favId) => favId !== id);
  } else {
    favor.push(id);
  }
  saveFavorites(favor);
  showPosts();
}//adds or removes a post from favorites.
function createPost(post) {
  const item = document.createElement("li");
  const date = new Date(post.createdAt).toLocaleString();
  const favorites = getFavorites();
  const isFavorite = favorites.includes(post.id);
  const fav = createButton(
  isFavorite ? "❤️" : "♡",
  "Favorite-item",
  () => addTofav(post.id)
);//button as heart so users can add or remove posts from their favorites .
  item.append(fav);
  const info = createElement("small", post.author + " · " + date);
if (post.updatedAt !== post.createdAt) {
  const edited = createElement("span", " · edited");
  edited.className = "edited";
  info.append(edited);
}
  
  item.append(createElement("h3", post.title),createElement("p", post.text), info);

  if (getKeys()[post.id]) {
    const actions = document.createElement("div");
    actions.className = "actions";
    actions.append(
      createButton("Edit", "secondary", () => startEdit(post)),
      createButton("Rename", "secondary", () => renamePost(post)),
      createButton("Delete", "danger", () => deletePost(post.id)),
    );
    item.append(actions);
  }

  return item;
}

function renderPosts(posts) {
  list.innerHTML = "";
  statusBox.className = "";
  statusBox.textContent = "";
  const favorites = getFavorites();
  const therFav = allPosts.some((post)=> favorites.includes(post.id))

  if (allPosts.length === 0) {
    statusBox.textContent = "No news yet. Write the first one!";
  }else if (favoriteInput.checked && !therFav) {
    statusBox.textContent = "You haven't added any favorite posts yet. ❤️";

  } else if (posts.length === 0) {
    statusBox.textContent = "No posts match your filters.";
  }

countBox.textContent = allPosts.length
  ? `Showing ${posts.length} of ${allPosts.length} posts`
  : "";
  posts.forEach((post) => list.append(createPost(post)));
}

// Takes all posts and returns only the ones to show: search, mine only, sort.
function getVisiblePosts() {
  let posts = [...allPosts];
posts = posts.filter((p) => {
  const trimtit= p.title.trim().toLowerCase()
  const trimvalue = searchInput.value.trim().toLowerCase()
  return trimtit.includes(trimvalue)  
})

if(sortSelect.value ==="newest"){
  posts.sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt) )
}else if(sortSelect.value ==="oldest"){
posts.sort((a,b)=> new Date(a.createdAt) - new Date(b.createdAt) )
}
if(mineInput.checked){
posts = posts.filter(p => getKeys()[p.id])
}
if (favoriteInput.checked) {
  const favorites = getFavorites();

  posts = posts.filter((post) => favorites.includes(post.id));
}

console.log(getKeys())
  return posts;
}

function showPosts() {
  renderPosts(getVisiblePosts());
}

function showLoading() {
  list.innerHTML = "";
  statusBox.className = "";
  statusBox.textContent = "Loading...";
  countBox.textContent = "";
}

function showError(message) {
  statusBox.className = "error";
  statusBox.textContent = "Error: " + message + " ";
  statusBox.append(createButton("Retry", "secondary", loadPosts));
}

async function loadPosts() {
  showLoading();

  try {
    allPosts = await request("/posts");
    showPosts();
  } catch (error) {
    showError(error.message);
  }
}
