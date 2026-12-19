// Event listeners and the start of the app. It is loaded last.

refreshButton.addEventListener("click", loadPosts);
form.addEventListener("submit", submitForm);
cancelButton.addEventListener("click", resetForm);
searchInput.addEventListener("input", showPosts);
sortSelect.addEventListener("change", showPosts);
mineInput.addEventListener("change", showPosts);
favoriteInput.addEventListener("change", showPosts);
liveInput.addEventListener("change", toggleLive);
textInput.addEventListener("input", updateTextCount);

resetForm();
loadPosts();