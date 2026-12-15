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
  let invalidParameters = false;

  for (const [name, maximum] of ALLOWED) {
    const values = incoming.searchParams.getAll(name);
    if (values.length > 1) {
      invalidParameters = true;
      continue;
    }
    if (values.length === 1) {
      const value = values[0];
      if (value.length === 0 || value.length > maximum) {
        invalidParameters = true;
        continue;
      }
      target.searchParams.set(name, value);
    }
  }

  history.replaceState(null, "", incoming.pathname);

  const hasState = Boolean(target.searchParams.get("state"));
  const hasCode = target.searchParams.has("code");
  const hasError = target.searchParams.has("error");
  const hasExactlyOneResult = hasCode !== hasError;
  if (invalidParameters || !hasState || !hasExactlyOneResult) {
    status.textContent = "El retorno de Mercado Libre está incompleto. Volvé a iniciar la conexión desde la aplicación local.";
    return;
  }

  continueLink.href = target.toString();
  continueLink.hidden = false;
  window.setTimeout(function () {
    window.location.replace(target.toString());
  }, 150);
})();
