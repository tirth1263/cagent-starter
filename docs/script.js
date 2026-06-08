const copyButton = document.querySelector("[data-copy-target]");

if (copyButton) {
  const status = document.querySelector(".copy-status");

  copyButton.addEventListener("click", async () => {
    const targetId = copyButton.getAttribute("data-copy-target");
    const target = targetId ? document.getElementById(targetId) : null;
    const command = target?.innerText.trim();

    if (!command) {
      return;
    }

    try {
      await navigator.clipboard.writeText(command);
      copyButton.textContent = "Copied";
      if (status) {
        status.textContent = "Command copied.";
      }

      window.setTimeout(() => {
        copyButton.textContent = "Copy";
        if (status) {
          status.textContent = "";
        }
      }, 1800);
    } catch {
      if (status) {
        status.textContent = "Copy the command from the terminal panel.";
      }
    }
  });
}
