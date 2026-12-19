// Step 5: the live board.

async function refreshQuietly() {
   try {
    allPosts = await request("/posts");
    showPosts();
  } catch (error){
    // Do nothing: the next tick will try again.
  }

}

function toggleLive() {
 if (liveInput.checked) {
    timerId = setInterval(refreshQuietly, 10000);
  } else {
    clearInterval(timerId);
    timerId = null;
  }
}
