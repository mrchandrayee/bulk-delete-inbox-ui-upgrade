(() => {
  const $ = id => document.getElementById(id);

  function setupInbox(config) {
    const list = $(config.listId);
    const selectAll = $(config.allId);
    const deleteButton = $(config.deleteId);
    const countLabel = $(config.countId);
    const emptyState = $(config.emptyId);
    const checks = () => [...list.querySelectorAll(".message-check")];
    const selected = () => checks().filter(check => check.checked);

    function update() {
      const all = checks();
      const chosen = selected();
      const count = chosen.length;
      countLabel.textContent = list.querySelectorAll(".message").length;
      selectAll.checked = all.length > 0 && count === all.length;
      selectAll.indeterminate = count > 0 && count < all.length;
      deleteButton.disabled = count === 0;
      if (config.selectedCountId) $(config.selectedCountId).textContent = count;
      all.forEach(check => check.closest(".message").classList.toggle("selected", check.checked));
      emptyState.hidden = list.querySelectorAll(".message").length !== 0;
    }

    selectAll.addEventListener("change", () => {
      checks().forEach(check => { check.checked = selectAll.checked; });
      update();
    });
    list.addEventListener("change", event => {
      if (event.target.matches(".message-check")) update();
    });

    deleteButton.addEventListener("click", () => {
      const chosen = selected();
      if (!chosen.length) return;
      const removed = chosen.map(check => {
        const element = check.closest(".message");
        return {element, next: element.nextElementSibling};
      });
      removed.forEach(({element}) => {
        element.classList.add("is-removing");
        element.setAttribute("aria-hidden", "true");
      });
      deleteButton.disabled = true;
      window.setTimeout(() => {
        removed.forEach(({element}) => element.remove());
        update();
        if (config.onDelete) config.onDelete(removed);
        else showToast(`${removed.length} message${removed.length === 1 ? "" : "s"} deleted`);
      }, 230);
      if (config.saveUndo) config.saveUndo(removed);
    });

    update();
    return {update, list};
  }

  let undoStack = [];
  let toastTimer = null;
  const toast = $("toast");
  function showToast(message) {
    $("toast-message").textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2600);
  }

  const basic = setupInbox({
    listId: "basic-list", allId: "basic-all", deleteId: "basic-delete",
    countId: "basic-count", emptyId: "basic-empty"
  });

  const premium = setupInbox({
    listId: "premium-list", allId: "premium-all", deleteId: "premium-delete",
    countId: "premium-count", emptyId: "premium-empty",
    selectedCountId: "selected-count",
    saveUndo: removed => {
      undoStack = removed;
      $("undo-button").disabled = false;
    }
  });

  $("undo-button").addEventListener("click", () => {
    if (!undoStack.length) return;
    undoStack.forEach(({element, next}) => {
      element.classList.remove("is-removing");
      element.removeAttribute("aria-hidden");
      element.querySelector(".message-check").checked = false;
      if (next && next.parentNode === premium.list) premium.list.insertBefore(element, next);
      else premium.list.appendChild(element);
    });
    const restored = undoStack.length;
    undoStack = [];
    $("undo-button").disabled = true;
    premium.update();
    showToast(`${restored} message${restored === 1 ? "" : "s"} restored`);
  });
})();
