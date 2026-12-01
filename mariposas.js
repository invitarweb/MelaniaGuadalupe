/* Mariposas volando por toda la invitación */
(function () {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // [borde oscuro, color principal, color claro]  — todas en tonos verdes
    var paletas = [
        ["#0b5d3b", "#2fb870", "#c4f5d8"],   // esmeralda
        ["#14532d", "#22c55e", "#bbf7d0"],   // verde vivo
        ["#065f46", "#10b981", "#a7f3d0"],   // jade
        ["#3f6212", "#84cc16", "#ecfccb"],   // verde lima
        ["#1b4332", "#52b788", "#d8f3dc"],   // verde salvia
        ["#0f766e", "#5eead4", "#ccfbf1"]    // verde menta
    ];
    var uid = 0;

    function svg(p) {
        var id = "mg" + (++uid);
        var d = p[0], m = p[1], l = p[2];

        // alas traseras (derecha) con colita, ocelo y lunares
        var tras =
            '<path d="M50 52C66 51 86 56 87 71C88 82 78 86 74 82C73 90 69 97 64 95C58 91 58 80 55 70C53 63 51 58 50 55Z" fill="url(#' + id + ')" stroke="' + d + '" stroke-width="1.3" stroke-linejoin="round"/>' +
            '<g stroke="' + d + '" stroke-width=".7" opacity=".4" fill="none" stroke-linecap="round">' +
                '<path d="M51 53C66 55 78 60 85 69"/><path d="M51 55C60 62 66 72 66 88"/>' +
            '</g>' +
            '<g fill="' + l + '" opacity=".9">' +
                '<circle cx="84" cy="64" r="1.6"/><circle cx="83" cy="73" r="1.5"/><circle cx="69" cy="90" r="1.3"/>' +
            '</g>' +
            '<circle cx="74" cy="68" r="6.2" fill="' + d + '" opacity=".9"/>' +
            '<circle cx="74" cy="68" r="4.4" fill="' + l + '"/>' +
            '<circle cx="74" cy="68" r="2.4" fill="' + d + '"/>' +
            '<circle cx="73" cy="67" r=".9" fill="#fff" opacity=".9"/>';

        // alas delanteras (derecha)
        var del =
            '<path d="M50 49C54 30 70 9 89 7C99 6 99 19 96 29C94 40 80 50 62 52C56 53 52 52 50 51Z" fill="url(#' + id + ')" stroke="' + d + '" stroke-width="1.3" stroke-linejoin="round"/>' +
            '<g stroke="' + d + '" stroke-width=".7" opacity=".4" fill="none" stroke-linecap="round">' +
                '<path d="M51 49C62 36 76 22 90 13"/><path d="M51 50C66 42 82 34 95 27"/><path d="M51 51C68 48 82 46 92 40"/>' +
            '</g>' +
            '<g fill="' + l + '" opacity=".95">' +
                '<circle cx="91" cy="15" r="2"/><circle cx="94.5" cy="23" r="1.8"/><circle cx="92" cy="31" r="1.6"/><circle cx="86" cy="39" r="1.4"/>' +
            '</g>' +
            '<path d="M58 44C66 30 78 18 88 13C80 24 70 36 60 47Z" fill="#fff" opacity=".22"/>';

        var espejo = 'transform="matrix(-1 0 0 1 100 0)"';

        return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
            '<defs><radialGradient id="' + id + '" gradientUnits="userSpaceOnUse" cx="50" cy="52" r="52">' +
                '<stop offset="0" stop-color="' + d + '"/><stop offset=".22" stop-color="' + m + '"/>' +
                '<stop offset=".7" stop-color="' + m + '"/><stop offset="1" stop-color="' + l + '"/>' +
            '</radialGradient></defs>' +
            '<g class="tras">' + tras + '<g ' + espejo + '>' + tras + '</g></g>' +
            '<g class="del">' + del + '<g ' + espejo + '>' + del + '</g></g>' +
            // cuerpo
            '<ellipse cx="50" cy="63" rx="2.9" ry="14" fill="#2a2320"/>' +
            '<g stroke="#5a4a40" stroke-width=".7" opacity=".8"><path d="M47.6 56H52.4M47.4 60H52.6M47.4 64H52.6M47.8 68H52.2M48.4 72H51.6"/></g>' +
            '<ellipse cx="50" cy="46" rx="3.6" ry="7" fill="#2a2320"/>' +
            '<circle cx="50" cy="37" r="3.3" fill="#1c1714"/>' +
            '<circle cx="48.6" cy="36" r=".9" fill="#fff" opacity=".7"/>' +
            // antenas con punta
            '<path d="M49 35C46 27 42 22 38 20M51 35C54 27 58 22 62 20" stroke="#2a2320" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
            '<circle cx="37.6" cy="19.8" r="1.6" fill="#2a2320"/><circle cx="62.4" cy="19.8" r="1.6" fill="#2a2320"/>' +
            '</svg>';
    }

    function rnd(a, b) { return a + Math.random() * (b - a); }

    function volar(el, size) {
        var W = window.innerWidth, H = window.innerHeight;
        var n = 7, pts = [], i;
        for (i = 0; i < n; i++) {
            pts.push({ x: rnd(-0.05, 1.05) * W, y: rnd(-0.05, 1.05) * H });
        }
        pts.push(pts[0]);                      // vuelve al inicio para repetir sin saltos
        var frames = [];
        for (i = 0; i < pts.length; i++) {
            var p = pts[i], q = (i < pts.length - 1) ? pts[i + 1] : pts[1];
            var ang = Math.atan2(q.x - p.x, -(q.y - p.y)) * 180 / Math.PI;
            frames.push({
                transform: "translate(" + (p.x - size / 2) + "px," + (p.y - size / 2) + "px) rotate(" + ang + "deg)",
                offset: i / (pts.length - 1)
            });
        }
        el.animate(frames, {
            duration: rnd(22000, 38000),
            iterations: Infinity,
            easing: "ease-in-out",
            delay: -rnd(0, 20000)
        });
    }

    // Aleteo natural: rafagas de aleteos (bajada rapida, subida lenta) y planeo con alas casi abiertas.
    // Las alas traseras se mueven con un pequeno retraso y el cuerpo sube y baja con cada aleteo.
    function aletear(m) {
        var svgEl = m.querySelector("svg");
        var del = m.querySelector(".del"), tras = m.querySelector(".tras");
        var T = rnd(430, 650);                       // duracion de un aleteo (ms)
        var k = Math.floor(rnd(3, 8));               // aleteos por rafaga
        var G = rnd(600, 1700);                      // planeo (ms)
        var total = k * T + G;
        var kfDel = [], kfTras = [], kfBody = [], i;

        function kf(arr, t, v, easing) {
            var o = { offset: Math.min(t / total, 1), transform: v };
            if (easing) o.easing = easing;
            arr.push(o);
        }
        var subida = "cubic-bezier(.35,0,.55,1)";    // alas hacia arriba: mas lenta
        var bajada = "cubic-bezier(.15,.7,.3,1)";    // alas hacia abajo: rapida y con fuerza

        for (i = 0; i < k; i++) {
            var t0 = i * T;
            var cierre = rnd(0.05, 0.2);             // cada aleteo es un poco distinto
            kf(kfDel,  t0,           "scaleX(1)",                      subida);
            kf(kfDel,  t0 + T * .58, "scaleX(" + cierre.toFixed(2) + ")", bajada);
            kf(kfTras, t0,           "scaleX(1)",                      subida);
            kf(kfTras, t0 + T * .58, "scaleX(" + (cierre + .07).toFixed(2) + ")", bajada);
            kf(kfBody, t0,           "translateY(-3px) scaleY(1)",     subida);
            kf(kfBody, t0 + T * .58, "translateY(2px) scaleY(.97)",    bajada);
        }
        // planeo: alas abiertas, con un leve temblor
        var s1 = rnd(.9, .97).toFixed(2), s2 = rnd(.82, .9).toFixed(2);
        kf(kfDel,  k * T,            "scaleX(1)",  "ease-out");
        kf(kfDel,  k * T + G * .45,  "scaleX(" + s1 + ")", "ease-in-out");
        kf(kfDel,  k * T + G * .8,   "scaleX(" + s2 + ")", "ease-in-out");
        kf(kfDel,  total,            "scaleX(1)");
        kf(kfTras, k * T,            "scaleX(1)",  "ease-out");
        kf(kfTras, k * T + G * .45,  "scaleX(" + s1 + ")", "ease-in-out");
        kf(kfTras, k * T + G * .8,   "scaleX(" + s2 + ")", "ease-in-out");
        kf(kfTras, total,            "scaleX(1)");
        kf(kfBody, k * T,            "translateY(-3px) scaleY(1)", "ease-in-out");
        kf(kfBody, k * T + G * .6,   "translateY(1px) scaleY(1)",  "ease-in-out");
        kf(kfBody, total,            "translateY(-3px) scaleY(1)");

        var inicio = -rnd(0, total);
        var opt = { duration: total, iterations: Infinity, fill: "both" };
        del.animate(kfDel,   Object.assign({ delay: inicio }, opt));
        tras.animate(kfTras, Object.assign({ delay: inicio + T * .09 }, opt));   // las traseras se retrasan
        svgEl.animate(kfBody, Object.assign({ delay: inicio }, opt));
    }

    function crear() {
        var cont = document.createElement("div");
        cont.id = "mariposas";
        cont.setAttribute("aria-hidden", "true");
        var total = window.innerWidth < 600 ? 6 : 10;
        for (var i = 0; i < total; i++) {
            var size = Math.round(rnd(30, 52));
            var pal = paletas[i % paletas.length];
            var m = document.createElement("div");
            m.className = "mariposa";
            m.style.width = m.style.height = size + "px";
            m.innerHTML = svg(pal);
            cont.appendChild(m);
            aletear(m);
            volar(m, size);
        }
        document.body.appendChild(cont);
    }

    if (document.body) crear();
    else document.addEventListener("DOMContentLoaded", crear);
})();