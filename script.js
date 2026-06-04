const views = Array.from(document.querySelectorAll(".view"));
const navButtons = Array.from(document.querySelectorAll("[data-view]"));
const primaryButton = document.querySelector(".primary-btn");
const exportButton = document.querySelector(".ghost-btn");

const viewTitles = {
  match: "AI 岗位匹配结果",
  board: "实习/校招投递看板",
  brief: "改版说明",
};

function showToast(message) {
  let toast = document.querySelector(".demo-toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "demo-toast";
    toast.setAttribute("role", "status");
    toast.style.cssText = [
      "position:fixed",
      "right:24px",
      "bottom:24px",
      "z-index:50",
      "max-width:320px",
      "padding:12px 14px",
      "border-radius:8px",
      "background:#17202a",
      "color:#fff",
      "box-shadow:0 18px 45px rgba(27,39,54,.18)",
      "font-size:14px",
      "line-height:1.5",
      "opacity:0",
      "transform:translateY(8px)",
      "transition:opacity .2s ease, transform .2s ease",
    ].join(";");
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  window.clearTimeout(toast.hideTimer);
  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  });

  toast.hideTimer = window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
  }, 2200);
}

function setActiveView(viewId, shouldUpdateHash = true) {
  const targetView = document.getElementById(viewId);

  if (!targetView) {
    return;
  }

  views.forEach((view) => {
    const isActive = view.id === viewId;
    view.classList.toggle("active", isActive);
    view.toggleAttribute("hidden", !isActive);
  });

  navButtons.forEach((button) => {
    const isActive = button.dataset.view === viewId;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  document.title = `${viewTitles[viewId] || "JobSync 改版 Demo"} - JobSync AI 求职管理工具改版 Demo`;

  if (shouldUpdateHash) {
    history.replaceState(null, "", `#${viewId}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function highlightBoardCard() {
  const boardCard = document.querySelector("#board .job-card.high");

  if (!boardCard) {
    return;
  }

  boardCard.animate(
    [
      { transform: "translateY(0)", boxShadow: "none" },
      { transform: "translateY(-4px)", boxShadow: "0 16px 32px rgba(47,143,97,.22)" },
      { transform: "translateY(0)", boxShadow: "none" },
    ],
    { duration: 850, easing: "ease-out" },
  );
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveView(button.dataset.view);
  });
});

primaryButton?.addEventListener("click", () => {
  setActiveView("board");
  window.setTimeout(highlightBoardCard, 280);
  showToast("已将“字节跳动 · AI 产品经理实习生”加入建议投递列。");
});

exportButton?.addEventListener("click", () => {
  showToast("演示版暂不导出文件，可在作品集中搭配 PRD 和页面截图展示。");
});

window.addEventListener("keydown", (event) => {
  const currentIndex = views.findIndex((view) => view.classList.contains("active"));

  if (event.key === "ArrowRight") {
    const nextView = views[(currentIndex + 1) % views.length];
    setActiveView(nextView.id);
  }

  if (event.key === "ArrowLeft") {
    const previousView = views[(currentIndex - 1 + views.length) % views.length];
    setActiveView(previousView.id);
  }
});

const initialView = window.location.hash.replace("#", "") || "match";
setActiveView(initialView, false);
