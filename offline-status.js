(() => {
  const status = document.createElement("div");
  status.id = "offline-status";
  status.setAttribute("role", "status");
  status.style.cssText = "position:fixed;top:max(8px,env(safe-area-inset-top));"
    + "right:8px;z-index:10000;padding:5px 9px;border-radius:5px;"
    + "background:#18212e;color:#fff;font:12px system-ui;pointer-events:none;"
    + "display:flex;align-items:center;gap:6px;flex-wrap:wrap;max-width:calc(100vw - 16px)";
  document.body.append(status);

  const workers = navigator.serviceWorker;
  if (!workers) {
    status.textContent = "이 브라우저에서는 오프라인 준비를 할 수 없습니다";
    return;
  }

  const workerUrl = new URL("offline-worker.js", document.baseURI).href;
  const ready = () => workers.controller?.scriptURL === workerUrl;
  let hasController = ready();
  let reloading = false;
  let hideTimer;

  const hideStatus = () => {
    clearTimeout(hideTimer);
    status.hidden = true;
    status.style.display = "none";
    status.style.pointerEvents = "none";
  };

  const showStatus = (message, duration = 0) => {
    clearTimeout(hideTimer);
    status.hidden = false;
    status.style.display = "flex";
    status.style.pointerEvents = "none";
    status.replaceChildren(document.createTextNode(message));
    if (duration) {
      hideTimer = setTimeout(hideStatus, duration);
    }
  };

  const makeButton = (label, primary, onClick) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.style.cssText = "padding:3px 8px;border-radius:4px;font:inherit;cursor:pointer;"
      + (primary
        ? "border:1px solid #3b82f6;background:#2563eb;color:#fff;"
        : "border:1px solid #475569;background:transparent;color:#cbd5e1;");
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      onClick();
    });
    return button;
  };

  const showUpdatePrompt = (waitingWorker) => {
    clearTimeout(hideTimer);
    status.hidden = false;
    status.style.display = "flex";
    status.style.pointerEvents = "auto";

    const label = document.createElement("span");
    label.textContent = "업데이트 준비 완료";

    const applyButton = makeButton("새 버전 적용", true, () => {
      showStatus("새 버전 적용 중…");
      waitingWorker.postMessage({ type: "SKIP_WAITING" });
    });

    const keepButton = makeButton("이전 버전으로", false, () => {
      hideStatus();
    });

    status.replaceChildren(label, applyButton, keepButton);
  };

  const showReady = () => showStatus("오프라인 준비 완료", 3500);
  const showFailure = () => {
    showStatus(ready()
      ? "오프라인 준비 완료 · 업데이트 실패"
      : "오프라인 준비 실패 · 인터넷 연결 후 새로고침");
  };
  const observe = (worker) => {
    if (!worker || worker.scriptURL !== workerUrl) return;
    const showState = () => {
      if (worker.state === "installing") {
        showStatus(ready() ? "오프라인 업데이트 중…" : "오프라인 파일 다운로드 중…");
      } else if (worker.state === "installed" && workers.controller) {
        showUpdatePrompt(worker);
      } else if (worker.state === "redundant") {
        showFailure();
      }
    };
    worker.addEventListener("statechange", showState);
    showState();
  };

  workers.addEventListener("controllerchange", () => {
    if (!ready()) return;
    if (hasController) {
      if (!reloading) {
        reloading = true;
        window.location.reload();
      }
    } else {
      hasController = true;
      showReady();
    }
  });
  if (ready()) showReady();
  else showStatus("오프라인 파일 다운로드 중…");

  workers.register(workerUrl, { updateViaCache: "none" }).then((registration) => {
    registration.addEventListener("updatefound", () => observe(registration.installing));
    observe(registration.installing || registration.waiting);
  }).catch(showFailure);
})();
