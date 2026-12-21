const navigation = document.getElementById("highlight-topics");
const status = navigation.querySelector('[role="status"]');
const entries = document.querySelectorAll(".home-highlights li[data-topic]");
const links = new Map(Array.from(navigation.querySelectorAll("a"), (link) => [new URL(link.href).searchParams.get("topic"), link]));

function showTopic() {
  const requested = new URLSearchParams(location.search).get("topic");
  const topic = links.has(requested) ? requested : null;
  for (const [key, link] of links) {
    if (key === topic) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  for (const entry of entries) {
    entry.hidden = Boolean(topic) && entry.dataset.topic !== topic;
  }
  status.textContent = topic ? `Showing highlights on ${links.get(topic).textContent.toLowerCase()}.` : "Showing all research highlights.";
}

for (const link of links.values()) {
  link.addEventListener("click", (event) => {
    // Preserve the browser's usual behavior for opening links in another tab.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.href !== location.href) history.pushState(null, "", link.href);
    showTopic();
  });
}

window.addEventListener("popstate", showTopic);
showTopic();
navigation.hidden = false;
