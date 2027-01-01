// Delivery locations: staff save a GPS pin, anyone approved can search it and get directions.
(function(){
  let places = [], pin = null, listening = false;
  const box = "width:100%;padding:10px;border:1px solid #d1d5db;border-radius:6px;margin-bottom:8px;";
  const btn = "padding:10px 14px;background:#111;color:#fff;border:none;border-radius:6px;font-weight:600;cursor:pointer;";
  const $ = id => document.getElementById(id);

  const wrap = document.createElement("div");
  wrap.style.cssText = "background:#fff;border:1px solid #e5e7eb;border-top:none;padding:10px 16px;";
  wrap.innerHTML = `
    <button id="loc-tab" style="${btn}">📍 Delivery Locations 🔍</button>
    <div id="loc-panel" style="display:none;margin-top:12px;max-height:60vh;overflow-y:auto;">
      <input id="loc-search" type="search" placeholder="🔍 Search plot, area, client or phone" aria-label="Search locations" style="${box}"/>
      <div id="loc-list" style="margin-bottom:16px;"></div>
      <strong style="display:block;margin-bottom:8px;">Save a delivery location (while you are there)</strong>
      <input id="loc-name" maxlength="80" placeholder="Plot or building name" aria-label="Plot name" style="${box}"/>
      <input id="loc-details" maxlength="200" placeholder="Area, floor, house no., landmark" aria-label="Details" style="${box}"/>
      <input id="loc-phone" type="tel" maxlength="20" placeholder="Client phone (optional)" aria-label="Client phone" style="${box}"/>
      <button id="loc-gps" style="${btn}">📡 Capture my location</button>
      <div id="loc-status" role="status" style="font-size:12px;color:#6b7280;margin:8px 0;"></div>
      <button id="loc-save" style="${btn}background:#16a34a;width:100%;">Save location</button>
    </div>`;
  const body = document.querySelector("#app-screen .app-body");
  body.parentNode.insertBefore(wrap, body);

  function render(){
    const q = $("loc-search").value.trim().toLowerCase();
    const found = places
      .filter(p => [p.name, p.details, p.phone].join(" ").toLowerCase().includes(q))
      .sort((a, b) => String(a.name).localeCompare(String(b.name)));
    $("loc-list").innerHTML = found.length ? found.slice(0, 30).map(p => `
      <div style="border:1px solid #e5e7eb;border-radius:8px;padding:10px;margin-bottom:8px;font-size:13px;">
        <strong>${esc(p.name)}</strong>
        <div style="color:#6b7280;font-size:12px;margin:3px 0 8px;">${esc(p.details)}${p.phone ? " · " + esc(p.phone) : ""} · saved by ${esc(p.by)}</div>
        <a href="https://www.google.com/maps/dir/?api=1&destination=${Number(p.lat)},${Number(p.lng)}" target="_blank" rel="noopener" style="${btn}display:inline-block;text-decoration:none;background:#2563eb;">🧭 Directions</a>
        ${currentUser.role === "CEO" ? `<button data-del="${esc(p.id)}" style="${btn}background:#dc2626;margin-left:6px;">Delete</button>` : ""}
      </div>`).join("") : `<div style="color:#6b7280;font-size:13px;">No saved location found.</div>`;
  }

  $("loc-tab").onclick = () => {
    const panel = $("loc-panel");
    const open = panel.style.display === "none";
    panel.style.display = open ? "block" : "none";
    body.style.display = open ? "none" : "";   // give the locations the whole screen
    if(open && !listening){
      listening = true;
      db.ref("locations").on("value", snap => {
        places = Object.entries(snap.val() || {}).map(([id, p]) => ({ ...p, id }));
        render();
      }, err => showFirebaseError("Failed to load locations: " + err.message));
    }
  };

  $("loc-search").oninput = render;

  $("loc-list").onclick = e => {
    const id = e.target.dataset.del;
    if(id && confirm("Delete this location?")){
      db.ref("locations/" + id).remove().catch(err => showFirebaseError("Delete failed: " + err.message));
    }
  };

  $("loc-gps").onclick = () => {
    pin = null;
    if(!navigator.geolocation){ $("loc-status").textContent = "This device cannot share its location."; return; }
    $("loc-status").textContent = "Finding you...";
    navigator.geolocation.getCurrentPosition(pos => {
      pin = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      const m = Math.round(pos.coords.accuracy);
      $("loc-status").textContent = "✓ Location captured, within about " + m + " m." +
        (m > 50 ? " Weak signal: step outside and capture again." : "");
    }, () => { $("loc-status").textContent = "Could not get location. Turn on GPS and allow location access."; },
    { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
  };

  $("loc-save").onclick = () => {
    const name = $("loc-name").value.trim();
    if(name.length < 2 || !pin){ toast("Enter the plot name and capture the location"); return; }
    db.ref("locations").push({
      name, ...pin, by: currentUser.name, time: Date.now(),
      details: $("loc-details").value.trim(), phone: $("loc-phone").value.trim()
    }).then(() => {
      toast("Location saved: " + name);
      ["loc-name", "loc-details", "loc-phone"].forEach(id => $(id).value = "");
      $("loc-status").textContent = "";
      pin = null;
    }).catch(err => showFirebaseError("Save failed: " + err.message));
  };
})();
