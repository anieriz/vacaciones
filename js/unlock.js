// Decrypts the accommodation details in the browser.
(() => {
  let unlocked = false;
  const card = tarjetaAlojamiento;
  const bytes = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));

  window.tarjetaAlojamiento = () => unlocked ? card() : card()
    .replace("Pendiente de confirmar", "Ocultos")
    .replace("</article>", `<form class="acciones unlock">
      <input type="password" aria-label="Clave" placeholder="Clave" autocomplete="current-password" required>
      <button class="btn mini">🔒 Ver datos</button>
      <span role="alert"></span></form></article>`);

  async function decrypt(passphrase) {
    const s = window.SECRET;
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(passphrase), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey(
      { name: "PBKDF2", hash: "SHA-256", salt: bytes(s.salt), iterations: s.iterations },
      base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(s.iv) }, key, bytes(s.data));
    return JSON.parse(new TextDecoder().decode(plain));
  }

  function renderCards() {
    renderPaquete();
    document.getElementById("alojamiento-emergencia").innerHTML = tarjetaAlojamiento();
  }

  document.addEventListener("submit", async event => {
    const form = event.target.closest("form.unlock");
    if (!form) return;
    event.preventDefault();
    let details;
    try { details = await decrypt(form.querySelector("input").value); }
    catch (e) { form.querySelector("span").textContent = "Clave incorrecta"; return; }
    unlocked = true;
    Object.assign(LUGARES.casa, details.casa);
    Object.assign(ALOJAMIENTO, details.alojamiento);
    const marker = marcadores.find(m => m._item.id === "casa");
    if (marker) {
      marker.setLatLng(details.casa.c).setTooltipContent(details.casa.n);
      precalcularPosicionesIconos(mapaGeneralRef);
    }
    renderCards();
    actualizar();
  });

  document.addEventListener("DOMContentLoaded", renderCards);
})();
