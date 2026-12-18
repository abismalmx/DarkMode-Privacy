(() => {
  const DEFAULTS = {
    enabled: true,
    excludedHosts: [],
  };

  const enabledInput = document.getElementById("enabled");
  const siteButton = document.getElementById("site-toggle");
  const siteLabel = document.getElementById("site");
  const statusLabel = document.getElementById("status");

  let hostname = "";

  function normalizeSettings(value) {
    const settings = value && typeof value === "object" ? value : {};
    return {
      enabled: typeof settings.enabled === "boolean" ? settings.enabled : DEFAULTS.enabled,
      excludedHosts: Array.isArray(settings.excludedHosts)
        ? settings.excludedHosts.filter((host) => typeof host === "string")
        : [],
    };
  }

  function render(settings) {
    enabledInput.checked = settings.enabled;
    enabledInput.disabled = false;

    const excluded = settings.excludedHosts.includes(hostname);
    siteButton.textContent = excluded
      ? "Activar modo oscuro en este sitio"
      : "Excluir este sitio";
    siteButton.disabled = !hostname;
    if (!hostname) {
      statusLabel.textContent = "Firefox restringe el acceso a esta página.";
    }
  }

  async function loadSettings() {
    const settings = await browser.storage.local.get(DEFAULTS);
    return normalizeSettings(settings);
  }

  async function initialize() {
    try {
      const [tab] = await browser.tabs.query({active: true, currentWindow: true});
      if (tab && typeof tab.url === "string") {
        const url = new URL(tab.url);
        if (url.protocol === "http:" || url.protocol === "https:") {
          hostname = url.hostname.toLowerCase();
        }
      }

      siteLabel.textContent = hostname || "Página no compatible";
      render(await loadSettings());
    } catch {
      siteLabel.textContent = "No se pudo leer esta página";
      statusLabel.textContent = "Firefox puede restringir el acceso en algunas páginas.";
      enabledInput.disabled = true;
      siteButton.disabled = true;
    }
  }

  enabledInput.addEventListener("change", async () => {
    enabledInput.disabled = true;
    statusLabel.textContent = "Guardando…";
    try {
      await browser.storage.local.set({enabled: enabledInput.checked});
      statusLabel.textContent = "Preferencia guardada localmente.";
      render(await loadSettings());
    } catch {
      statusLabel.textContent = "No se pudo guardar la preferencia.";
      enabledInput.disabled = false;
    }
  });

  siteButton.addEventListener("click", async () => {
    if (!hostname) {
      return;
    }
    siteButton.disabled = true;
    statusLabel.textContent = "Guardando…";
    try {
      const settings = await loadSettings();
      const excluded = new Set(settings.excludedHosts);
      if (excluded.has(hostname)) {
        excluded.delete(hostname);
      } else {
        excluded.add(hostname);
      }
      await browser.storage.local.set({excludedHosts: [...excluded]});
      statusLabel.textContent = "Excepción guardada localmente.";
      render(await loadSettings());
    } catch {
      statusLabel.textContent = "No se pudo guardar la excepción.";
      siteButton.disabled = false;
    }
  });

  browser.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === "local" && (changes.enabled || changes.excludedHosts)) {
      loadSettings().then(render).catch(() => {
        statusLabel.textContent = "No se pudo leer la preferencia guardada.";
      });
    }
  });

  initialize();
})();
