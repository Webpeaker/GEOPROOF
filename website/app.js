// Initialize Lucide icons
lucide.createIcons();

document.addEventListener("DOMContentLoaded", () => {
    // ─── Desktop Cursor Glow Effect ──────────────────────────────────────────
    const cursorGlow = document.getElementById("cursor-glow");
    document.addEventListener("mousemove", (e) => {
        if (window.innerWidth > 992) {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        }
    });

    // ─── 3D Card Tilt Effect ──────────────────────────────────────────────────
    const tiltCards = document.querySelectorAll(".tilt-card");
    tiltCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const xc = rect.width / 2;
            const yc = rect.height / 2;
            
            // Calculate tilt degrees (max 10 degrees)
            const angleX = (yc - y) / (yc / 8);
            const angleY = (x - xc) / (xc / 8);
            
            card.style.setProperty("--rx", `${angleX}deg`);
            card.style.setProperty("--ry", `${angleY}deg`);
        });

        card.addEventListener("mouseleave", () => {
            card.style.setProperty("--rx", "0deg");
            card.style.setProperty("--ry", "0deg");
        });
    });

    // ─── Elements ─────────────────────────────────────────────────────────────
    // Interactive switches
    const toggleCoords = document.getElementById("toggle-coords");
    const toggleAddress = document.getElementById("toggle-address");
    const toggleMapTile = document.getElementById("toggle-maptile");
    const toggleWeather = document.getElementById("toggle-weather");

    // Live Custom Fields Inputs
    const inputLat = document.getElementById("input-latitude");
    const inputLng = document.getElementById("input-longitude");
    const inputAlt = document.getElementById("input-altitude");
    const inputAcc = document.getElementById("input-accuracy");
    const inputCity = document.getElementById("input-city");
    const inputAddress = document.getElementById("input-address");
    const inputCompany = document.getElementById("input-company");
    const inputWeatherDesc = document.getElementById("input-weather-desc");

    // Format Selectors
    const selectDate = document.getElementById("select-date");
    const selectTime = document.getElementById("select-time");

    // Simulator canvas items
    const simCanvasImg = document.getElementById("sim-canvas-img");
    const simWatermarkCard = document.getElementById("sim-watermark-card");
    const simMapTile = document.getElementById("sim-map-tile");
    const simCity = document.getElementById("sim-city");
    const simSub = document.getElementById("sim-sub");
    const simCoords = document.getElementById("sim-coords");
    const simAltAcc = document.getElementById("sim-alt-acc");
    const simDatetime = document.getElementById("sim-datetime");
    const simWeather = document.getElementById("sim-weather");
    const simLogoText = document.getElementById("sim-logo-text");

    // Watermark placement buttons
    const posButtons = document.querySelectorAll(".pos-btn");

    // Preset Scenario buttons
    const scenarioButtons = document.querySelectorAll(".scenario-btn");

    // ─── Scenario Data Templates ──────────────────────────────────────────────
    const scenarios = {
        construction: {
            image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
            lat: 40.760822,
            lng: -73.988081,
            alt: 15.2,
            acc: 3,
            city: "Manhattan, NY, USA 🇺🇸",
            address: "797 8th Ave, Times Square, NY 10019",
            weather: "☀️ 24°C Clear Sky",
            company: "GeoProof"
        },
        hiking: {
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
            lat: 46.020713,
            lng: 7.749117,
            alt: 3120.4,
            acc: 8,
            city: "Zermatt, Valais, Switzerland 🇨🇭",
            address: "Matterhorn Ridge, Alpine Route 4",
            weather: "❄️ -2°C Light Snow",
            company: "Alps Ecotag"
        },
        logistics: {
            image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=800&q=80",
            lat: 51.924420,
            lng: 4.477733,
            alt: -2.1,
            acc: 5,
            city: "Rotterdam, Netherlands 🇳🇱",
            address: "Port Gate 12, Terminal 4C, Maasvlakte",
            weather: "🌧️ 12°C Rain Showers",
            company: "EuroTransit"
        },
        ecology: {
            image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80",
            lat: 35.676192,
            lng: 139.650328,
            alt: 45.8,
            acc: 4,
            city: "Suginami City, Tokyo, Japan 🇯🇵",
            address: "2-Chome Koenjiminami, Forest Park",
            weather: "☁️ 18°C Overcast",
            company: "BioRegistry"
        }
    };

    // ─── Leaflet Maps Initialization ─────────────────────────────────────────
    let heroMap = null;
    let simMap = null;
    let heroMarker = null;
    let simMarker = null;

    function updateMaps(lat, lng) {
        // Hero mockup map initialization and update
        if (!heroMap) {
            try {
                heroMap = L.map("hero-mini-map", {
                    zoomControl: false,
                    attributionControl: false,
                    dragging: false,
                    scrollWheelZoom: false,
                    touchZoom: false
                }).setView([lat, lng], 14);

                L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
                    maxZoom: 20
                }).addTo(heroMap);

                heroMarker = L.marker([lat, lng]).addTo(heroMap);
            } catch (err) {
                console.error("Hero map initialization failed:", err);
            }
        } else {
            heroMap.setView([lat, lng], 14);
            if (heroMarker) {
                heroMarker.setLatLng([lat, lng]);
            }
        }

        // Sandbox Simulator map initialization and update
        if (!simMap) {
            try {
                simMap = L.map("sim-leaflet-map", {
                    zoomControl: false,
                    attributionControl: false,
                    dragging: true,
                    scrollWheelZoom: false
                }).setView([lat, lng], 14);

                L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
                    maxZoom: 20
                }).addTo(simMap);

                simMarker = L.marker([lat, lng]).addTo(simMap);
                
                // Redraw map on drag
                setTimeout(() => {
                    simMap.invalidateSize();
                }, 200);
            } catch (err) {
                console.error("Simulator map initialization failed:", err);
            }
        } else {
            simMap.setView([lat, lng], 14);
            if (simMarker) {
                simMarker.setLatLng([lat, lng]);
            }
            // Force redraw in case size changed
            simMap.invalidateSize();
        }
    }

    // Initialize map tiles with construction coordinates
    updateMaps(40.760822, -73.988081);

    // ─── Syncing UI Controls and Overlays ───────────────────────────────────
    function renderWatermarkDetails() {
        // Toggles
        simCoords.style.display = toggleCoords.checked ? "block" : "none";
        simAltAcc.style.display = toggleCoords.checked ? "block" : "none";
        simCity.style.display = toggleAddress.checked ? "block" : "none";
        simSub.style.display = toggleAddress.checked ? "block" : "none";
        simMapTile.style.display = toggleMapTile.checked ? "block" : "none";
        simWeather.style.display = toggleWeather.checked ? "block" : "none";

        // Text Inputs
        const latVal = parseFloat(inputLat.value) || 0;
        const lngVal = parseFloat(inputLng.value) || 0;
        const altVal = parseFloat(inputAlt.value) || 0;
        const accVal = parseInt(inputAcc.value) || 0;

        const latDir = latVal >= 0 ? "N" : "S";
        const lngDir = lngVal >= 0 ? "E" : "W";
        const absLat = Math.abs(latVal).toFixed(6);
        const absLng = Math.abs(lngVal).toFixed(6);

        simCoords.textContent = `Lat ${absLat}°${latDir}   Long ${absLng}°${lngDir}`;
        simAltAcc.textContent = `Alt: ${altVal.toFixed(1)}m   Acc: ±${accVal}m`;

        simCity.textContent = inputCity.value;
        simSub.textContent = inputAddress.value;
        simLogoText.textContent = inputCompany.value;
        simWeather.innerHTML = `<span class="weather-icon"></span> ${inputWeatherDesc.value}`;

        // Map trigger update
        if (toggleMapTile.checked) {
            updateMaps(latVal, lngVal);
        }
    }

    // Connect text inputs and switch event listeners
    const triggerInputs = [
        toggleCoords, toggleAddress, toggleMapTile, toggleWeather,
        inputLat, inputLng, inputAlt, inputAcc, inputCity, inputAddress,
        inputCompany, inputWeatherDesc
    ];

    triggerInputs.forEach(input => {
        input.addEventListener("input", renderWatermarkDetails);
        input.addEventListener("change", renderWatermarkDetails);
    });

    // ─── Watermark Alignment Corners Selection ────────────────────────────────
    posButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            posButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const targetPos = btn.getAttribute("data-pos");
            
            // Remove previous positioning classes
            simWatermarkCard.classList.remove("pos-top-left", "pos-top-right", "pos-bottom-left", "pos-bottom-right");
            
            // Add selected placement class
            simWatermarkCard.classList.add(`pos-${targetPos}`);
        });
    });

    // ─── Preset Scenarios Loader ──────────────────────────────────────────────
    scenarioButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            scenarioButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const sceneKey = btn.getAttribute("data-scenario");
            const data = scenarios[sceneKey];

            if (data) {
                // Update inputs
                inputLat.value = data.lat;
                inputLng.value = data.lng;
                inputAlt.value = data.alt;
                inputAcc.value = data.acc;
                inputCity.value = data.city;
                inputAddress.value = data.address;
                inputWeatherDesc.value = data.weather;
                inputCompany.value = data.company;

                // Load image
                simCanvasImg.style.filter = "brightness(0.3) blur(2px)";
                setTimeout(() => {
                    simCanvasImg.src = data.image;
                    simCanvasImg.style.filter = "brightness(1)";
                }, 200);

                // Run overlay rendering pipeline
                renderWatermarkDetails();
            }
        });
    });

    // ─── Live Chronological Ticking Clock ─────────────────────────────────────
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    function getFormattedDateTime() {
        const now = new Date();
        const dateFmt = selectDate.value;
        const timeFmt = selectTime.value;

        // Date Builder
        let dateStr = "";
        const day = String(now.getDate()).padStart(2, "0");
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const monthLong = months[now.getMonth()];
        const year = now.getFullYear();

        if (dateFmt === "dd/MM/yyyy") {
            dateStr = `${day}/${month}/${year}`;
        } else if (dateFmt === "MM/dd/yyyy") {
            dateStr = `${month}/${day}/${year}`;
        } else if (dateFmt === "yyyy-MM-dd") {
            dateStr = `${year}-${month}-${day}`;
        } else if (dateFmt === "dd MMM yyyy") {
            dateStr = `${day} ${monthLong} ${year}`;
        }

        // Time Builder
        let timeStr = "";
        let hours = now.getHours();
        const minutes = String(now.getMinutes()).padStart(2, "0");
        const ampm = hours >= 12 ? "PM" : "AM";

        if (timeFmt === "12h") {
            const h12 = hours % 12 || 12;
            timeStr = `${String(h12).padStart(2, "0")}:${minutes} ${ampm}`;
        } else {
            timeStr = `${String(hours).padStart(2, "0")}:${minutes}`;
        }

        // GMT calculation
        const offsetMin = -now.getTimezoneOffset();
        const offsetHour = Math.floor(Math.abs(offsetMin) / 60);
        const offsetRemainingMin = Math.abs(offsetMin) % 60;
        const sign = offsetMin >= 0 ? "+" : "-";
        const gmtOffset = `GMT${sign}${String(offsetHour).padStart(2, "0")}:${String(offsetRemainingMin).padStart(2, "0")}`;

        const weekday = weekdays[now.getDay()];
        return `${weekday} ${dateStr} ${timeStr} ${gmtOffset}`;
    }

    function tick() {
        const formatted = getFormattedDateTime();
        document.getElementById("mockup-datetime").textContent = formatted;
        simDatetime.textContent = formatted;
    }

    // Sync clock
    setInterval(tick, 1000);
    tick(); // initial run

    selectDate.addEventListener("change", tick);
    selectTime.addEventListener("change", tick);



    // Save simulation in customizer
    const btnExport = document.getElementById("btn-export-photo");
    btnExport.addEventListener("click", () => {
        showToast("💾 Saved watermarked canvas output to downloads folder.");
    });

    // APK download toast alert
    const btnDownload = document.getElementById("btn-download-apk");
    btnDownload.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("📥 Starting package download: geoproof-camera-v2.1.apk (14.2 MB)");
    });

    // ─── Floating Toast Notification System ──────────────────────────────────
    function showToast(message) {
        const container = document.getElementById("toast-container");
        const toast = document.createElement("div");
        toast.className = "toast";
        toast.innerHTML = `
            <div class="toast-icon"><i data-lucide="check-circle-2"></i></div>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        // Initialize lucide check icon in toast
        lucide.createIcons({
            nodeList: [toast]
        });

        // Trigger slide-out after 3.5 seconds
        setTimeout(() => {
            toast.classList.add("toast-out");
            toast.addEventListener("animationend", () => {
                toast.remove();
            });
        }, 3500);
    }

    // Run first render cycle
    renderWatermarkDetails();
});
