(() => {
  const DEFAULTS = {
    enabled: true,
    excludedHosts: [],
  };

  function getHostname() {
    try {
      return window.location.hostname.toLowerCase();
    } catch {
      return "";
    }
  }

  function shouldEnable(settings) {
    const hostname = getHostname();
    return Boolean(
      settings.enabled &&
      hostname &&
      !settings.excludedHosts.includes(hostname)
    );
  }

  function apply(settings) {
    const root = document.documentElement;
    if (!root) {
      return;
    }

    if (shouldEnable(settings)) {
      root.setAttribute("data-darkmode", "on");
    } else {
      root.removeAttribute("data-darkmode");
    }
  }

  function normalizeSettings(value) {
    const settings = value && typeof value === "object" ? value : {};
    return {
      enabled: typeof settings.enabled === "boolean" ? settings.enabled : DEFAULTS.enabled,
      excludedHosts: Array.isArray(settings.excludedHosts)
        ? settings.excludedHosts.filter((host) => typeof host === "string")
        : DEFAULTS.excludedHosts,
    };
  }

  browser.storage.local.get(DEFAULTS).then((settings) => {
    apply(normalizeSettings(settings));
  }).catch(() => {
    apply(DEFAULTS);
  });

  browser.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local" || (!changes.enabled && !changes.excludedHosts)) {
      return;
    }

    browser.storage.local.get(DEFAULTS).then((settings) => {
      apply(normalizeSettings(settings));
    }).catch(() => {
      apply(DEFAULTS);
    });
  });
})();
