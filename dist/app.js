const $ = (s) => document.querySelector(s),
  all = (s) => document.querySelectorAll(s);
$(".theme").onclick = () => {
  const d = document.documentElement.classList.toggle("dark");
  try {
    localStorage.theme = d ? "dark" : "light";
  } catch {}
};
$(".menu").onclick = (e) =>
  e.currentTarget.setAttribute(
    "aria-expanded",
    $("nav").classList.toggle("open"),
  );
all(".copy").forEach(
  (b) =>
    (b.onclick = async () => {
      const code = b.parentElement.querySelector("code"),
        s = code.textContent;
      try {
        await navigator.clipboard.writeText(s);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        if (!document.execCommand("copy")) return;
      }
      b.classList.add("done");
      b.setAttribute("aria-label", "Copied");
      setTimeout(() => {
        b.classList.remove("done");
        b.setAttribute("aria-label", "Copy command");
      }, 1600);
    }),
);
const finder = $("#finder"),
  q = $("input"),
  results = $(".results");
let data;
function search() {
  const terms = q.value.trim().toLowerCase().split(/\s+/);
  results.replaceChildren();
  for (const p of data.filter((p) =>
    terms.every((t) =>
      (p.title + " " + p.desc + " " + p.body).toLowerCase().includes(t),
    ),
  )) {
    const a = document.createElement("a");
    a.href = "/" + p.id + "/";
    a.innerHTML = "<strong>" + p.title + "</strong><span>" + p.desc + "</span>";
    results.append(a);
  }
  if (!results.children.length)
    results.textContent = "No matching guide. Try “tokens” or “task”.";
}
$(".search").onclick = async () => {
  finder.showModal();
  q.value = "";
  q.focus();
  try {
    data ??= await (await fetch("/search.json")).json();
    search();
  } catch {
    results.innerHTML = '<a href="/docs/">Browse all documentation</a>';
  }
};
q.oninput = () => data && search();
q.onkeydown = (e) => {
  if (e.key === "Enter") results.querySelector("a")?.click();
};
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (!$("dialog[open]")) $(".search").click();
  }
});
all("dialog").forEach((d) => {
  d.querySelector(".close").onclick = () => d.close();
  d.onclick = (e) => {
    if (e.target === d) d.close();
  };
});
if ($("#movie")) {
  const video = $("#movie video");
  const chapter = $("#chapter");
  chapter.onchange = () => {
    video.currentTime = Number(chapter.value);
    chapter.selectedIndex = 0;
    video.play().catch(() => {});
  };
  $("#watch").onclick = () => {
    $("#movie").showModal();
    $("video")
      .play()
      .catch(() => {});
  };
  $("#movie").onclose = () => $("video").pause();
  const sample = [
    ["cartDiscount.ts", 51],
    ["pricing.ts", 266],
    ["membership.ts", 31],
  ];
  all(".tabs button").forEach(
    (b, i) =>
      (b.onclick = () => {
        all(".tabs button").forEach((t) =>
          t.setAttribute("aria-pressed", t === b),
        );
        const files = sample.slice(i),
          total = files.reduce((n, f) => n + f[1], 0);
        $(".report").innerHTML =
          "<small>ESTIMATED CONTEXT</small><h3>" +
          total +
          " tokens</h3>" +
          files
            .map(
              ([file, n], j) =>
                '<div><span style="padding-left:' +
                j +
                'em">' +
                (j ? "└ " : "") +
                file +
                "</span><b>" +
                n +
                "</b></div>",
            )
            .join("") +
          "<p>" +
          files[0][1] +
          " own + " +
          (total - files[0][1]) +
          " from imports</p>";
      }),
  );
  $(".tabs button").click();
}
$(".sponsor").onclick = () => $("#support").showModal();
