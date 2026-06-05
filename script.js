document.addEventListener('DOMContentLoaded', function() {
  // Elements
  const tweetTextarea = document.getElementById('tweetText');
  const postTweetBtn = document.getElementById('postTweetBtn');
  const tweetsFeed = document.getElementById('tweetsFeed');
  const modalTweetText = document.getElementById('modalTweetText');
  const modalPostBtn = document.getElementById('modalPostTweetBtn');
  const openTweetModalBtn = document.getElementById('openTweetModalBtn');
  const tweetModal = document.getElementById('tweetModal');
  const closeTweetModal = document.getElementById('closeTweetModal');
  const openLoginModalBtn = document.getElementById('openLoginModalBtn');
  const loginModal = document.getElementById('loginModal');
  const closeLoginModal = document.getElementById('closeLoginModal');
  const demoLoginBtn = document.getElementById('demoLoginBtn');
  const darkModeToggle = document.getElementById('darkModeToggle');

  let tweets = [
    { id: 1, name: "React Updates", handle: "@reactjs", text: "We just released React 19! Check out the new features 🚀", avatar: "https://i.pravatar.cc/150?img=1" },
    { id: 2, name: "Giovanni", handle: "@giovanni", text: "Building a Twitter clone to learn frontend dev. So much fun!", avatar: "https://i.pravatar.cc/150?img=2" }
  ];

  function renderTweets() {
    if (!tweetsFeed) return;
    tweetsFeed.innerHTML = '';
    tweets.forEach(tweet => {
      const card = document.createElement('div');
      card.className = 'tweet-card';
      card.innerHTML = `
        <img src="${tweet.avatar}" class="avatar-small">
        <div class="tweet-content">
          <div><span class="tweet-name">${tweet.name}</span><span class="tweet-handle">${tweet.handle}</span></div>
          <div class="tweet-text">${tweet.text}</div>
        </div>
      `;
      tweetsFeed.appendChild(card);
    });
  }

  function addTweet(text) {
    if (!text.trim()) return;
    tweets.unshift({
      id: Date.now(),
      name: "Giovanni",
      handle: "@giovanni",
      text: text.trim(),
      avatar: "https://i.pravatar.cc/150?img=2"
    });
    renderTweets();
    if (tweetTextarea) tweetTextarea.value = '';
    if (modalTweetText) modalTweetText.value = '';
  }

  if (postTweetBtn) postTweetBtn.onclick = () => addTweet(tweetTextarea?.value);
  if (modalPostBtn) modalPostBtn.onclick = () => { addTweet(modalTweetText?.value); if (tweetModal) tweetModal.style.display = 'none'; };
  if (openTweetModalBtn) openTweetModalBtn.onclick = () => { if (tweetModal) tweetModal.style.display = 'block'; };
  if (closeTweetModal) closeTweetModal.onclick = () => { if (tweetModal) tweetModal.style.display = 'none'; };
  if (openLoginModalBtn) openLoginModalBtn.onclick = () => { if (loginModal) loginModal.style.display = 'block'; };
  if (closeLoginModal) closeLoginModal.onclick = () => { if (loginModal) loginModal.style.display = 'none'; };
  if (demoLoginBtn) demoLoginBtn.onclick = () => { alert("Demo login"); if (loginModal) loginModal.style.display = 'none'; };
  window.onclick = (e) => {
    if (tweetModal && e.target === tweetModal) tweetModal.style.display = 'none';
    if (loginModal && e.target === loginModal) loginModal.style.display = 'none';
  };

  // Dark mode
  if (darkModeToggle) {
    if (localStorage.getItem('darkMode') === 'enabled') document.body.classList.add('dark-mode');
    darkModeToggle.onclick = () => {
      document.body.classList.toggle('dark-mode');
      localStorage.setItem('darkMode', document.body.classList.contains('dark-mode') ? 'enabled' : 'disabled');
    };
  }

  renderTweets();
});