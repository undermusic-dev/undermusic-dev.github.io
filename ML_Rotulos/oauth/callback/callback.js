(function () {
  "use strict";

  const LOCAL_CALLBACK = "http://127.0.0.1:8765/oauth/callback";
  const ALLOWED = new Map([
    ["code", 4096],
    ["state", 512],
    ["error", 200],
    ["error_description", 500],
  ]);

  const incoming = new URL(window.location.href);
  const target = new URL(LOCAL_CALLBACK);
  const status = document.getElementById("status");
  const continueLink = document.getElementById("continue-link");

  for (const [name, maximum] of ALLOWED) {
    const value = incoming.searchParams.get(name);
    if (value !== null && value.length <= maximum) {
      target.searchParams.set(name, value);
    }
  }

  history.replaceState(null, "", incoming.pathname);

  const hasState = target.searchParams.has("state");
  const hasResult = target.searchParams.has("code") || target.searchParams.has("error");
  if (!hasState || !hasResult) {
    status.textContent = "El retorno de Mercado Libre está incompleto. Volvé a iniciar la conexión desde la aplicación local.";
    return;
  }

  continueLink.href = target.toString();
  continueLink.hidden = false;
  window.setTimeout(function () {
    window.location.replace(target.toString());
  }, 150);
})();
