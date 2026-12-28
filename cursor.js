// Replaces the mouse pointer with a gold dot and a fine ring that glides after it. Mouse and trackpad only.
(function () {
    if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cur = document.createElement('div');
    cur.id = 'cur';
    cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<b></b><i></i>';
    document.body.appendChild(cur);

    var root = document.documentElement;
    var ring = cur.firstChild, dot = cur.lastChild;
    var x = 0, y = 0, toX = 0, toY = 0, frame = 0;

    function place(el, px, py) { el.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)'; }

    // The dot sits exactly on the pointer; the ring eases in behind it
    function draw() {
        var dx = toX - x, dy = toY - y;
        var ease = calm ? 1 : 0.18;
        x += dx * ease;
        y += dy * ease;
        place(ring, x, y);
        frame = Math.abs(dx) + Math.abs(dy) > 0.2 ? requestAnimationFrame(draw) : 0;
    }

    function hide() { root.classList.remove('has-cursor'); }

    // The normal pointer is hidden only once the dot has a position, so it can never go missing
    document.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return hide();
        toX = e.clientX;
        toY = e.clientY;
        place(dot, toX, toY);
        if (!root.classList.contains('has-cursor')) { x = toX; y = toY; root.classList.add('has-cursor'); }
        if (!frame) frame = requestAnimationFrame(draw);
    }, { passive: true });

    document.addEventListener('pointerover', function (e) {
        var t = e.target;
        if (!t.closest) return;
        var typing = !!t.closest('textarea, input:not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio])');
        cur.classList.toggle('is-text', typing);
        cur.classList.toggle('is-link', !typing && !!t.closest('a, button, summary, select, label, [data-chat]'));
    }, { passive: true });

    document.addEventListener('pointerdown', function () { cur.classList.add('is-down'); });
    document.addEventListener('pointerup', function () { cur.classList.remove('is-down'); });
    document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) hide(); });
    window.addEventListener('blur', hide);
})();
