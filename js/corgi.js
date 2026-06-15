/* ============================================================
   Corgi illustration factory
   Hand-built SVG corgis with animatable parts (ears, eyes,
   tail, head, cheeks). Each instance is independent so it can
   blink, wag and tilt on its own.
   variant: "milton" | "mirian"
   ============================================================ */
(function (global) {
  "use strict";

  let _id = 0;

  /* A single sitting, front-facing corgi. */
  function corgi(variant, opts) {
    opts = opts || {};
    const v = variant === "mirian" ? "mirian" : "milton";
    const sleeping = opts.sleeping ? " is-sleeping" : "";
    const extra = opts.className ? " " + opts.className : "";
    const uid = "cg" + _id++;

    // Mirian wears a tiny rosé bow; Milton has a little tuft.
    const accessory =
      v === "mirian"
        ? `<g class="corgi-bow">
             <path d="M100 20 q-16 -10 -20 4 q-2 12 20 8 z" class="bow-fill"/>
             <path d="M100 20 q16 -10 20 4 q2 12 -20 8 z" class="bow-fill"/>
             <circle cx="100" cy="28" r="6" class="bow-knot"/>
           </g>`
        : `<path class="corgi-tuft" d="M100 16 q-7 8 0 16 q7 -8 0 -16 z"/>`;

    // Optional floating heart (used on Mirian's profile etc.)
    const heart = opts.heart
      ? `<path class="corgi-side-heart" d="M168 70
             c-4 -8 -16 -7 -16 2 c0 7 9 12 16 18
             c7 -6 16 -11 16 -18 c0 -9 -12 -10 -16 -2 z"/>`
      : "";

    return `
    <svg class="corgi corgi--${v}${sleeping}${extra}" viewBox="0 0 200 210"
         role="img" aria-label="Ilustração do corgi ${v === "mirian" ? "Mirian" : "Milton"}"
         data-corgi="${v}" id="${uid}">
      <!-- soft ground shadow -->
      <ellipse class="corgi-shadow" cx="100" cy="196" rx="58" ry="11"/>

      <!-- TAIL (behind body) -->
      <g class="corgi-tail">
        <path class="fur" d="M150 150 q34 -6 30 -34 q-2 -16 -16 -10 q-12 6 -22 30 z"/>
        <path class="fur-light" d="M163 116 q9 -2 7 12 q-9 2 -7 -12 z"/>
      </g>

      <!-- BODY -->
      <g class="corgi-body">
        <ellipse class="fur" cx="100" cy="156" rx="56" ry="44"/>
        <path class="fur-light" d="M100 124
              c-26 0 -34 24 -34 44 c0 18 16 30 34 30
              c18 0 34 -12 34 -30 c0 -20 -8 -44 -34 -44 z"/>
        <!-- front paws -->
        <ellipse class="paw" cx="78" cy="192" rx="15" ry="11"/>
        <ellipse class="paw" cx="122" cy="192" rx="15" ry="11"/>
        <path class="paw-line" d="M78 188 v8 M73 191 h10 M122 188 v8 M117 191 h10"/>
      </g>

      <!-- HEAD -->
      <g class="corgi-head">
        ${accessory}
        <!-- ears -->
        <g class="corgi-ear corgi-ear--l">
          <path class="fur" d="M64 56 q-20 -34 -32 -10 q-6 26 22 36 z"/>
          <path class="ear-inner" d="M58 56 q-12 -20 -20 -8 q-4 16 14 22 z"/>
        </g>
        <g class="corgi-ear corgi-ear--r">
          <path class="fur" d="M136 56 q20 -34 32 -10 q6 26 -22 36 z"/>
          <path class="ear-inner" d="M142 56 q12 -20 20 -8 q4 16 -14 22 z"/>
        </g>

        <!-- face -->
        <ellipse class="fur" cx="100" cy="96" rx="50" ry="46"/>
        <!-- light muzzle / cheeks blaze -->
        <path class="fur-light" d="M100 70
              c-22 0 -30 18 -30 36 c0 20 14 34 30 34
              c16 0 30 -14 30 -34 c0 -18 -8 -36 -30 -36 z"/>

        <!-- blush cheeks -->
        <ellipse class="cheek" cx="70" cy="108" rx="10" ry="7"/>
        <ellipse class="cheek" cx="130" cy="108" rx="10" ry="7"/>

        <!-- eyes -->
        <g class="corgi-eyes">
          <g class="eye eye--l">
            <ellipse class="eye-open" cx="82" cy="92" rx="7.5" ry="8.5"/>
            <circle class="eye-shine" cx="84.5" cy="89" r="2.4"/>
            <path class="eye-closed" d="M74 93 q8 7 16 0"/>
          </g>
          <g class="eye eye--r">
            <ellipse class="eye-open" cx="118" cy="92" rx="7.5" ry="8.5"/>
            <circle class="eye-shine" cx="120.5" cy="89" r="2.4"/>
            <path class="eye-closed" d="M110 93 q8 7 16 0"/>
          </g>
        </g>

        <!-- nose + mouth -->
        <path class="nose" d="M100 108 q-9 0 -8 6 q1 5 8 6 q7 -1 8 -6 q1 -6 -8 -6 z"/>
        <path class="mouth" d="M100 122 v6 M100 128 q-9 8 -17 2 M100 128 q9 8 17 2"/>
        <!-- little tongue (Milton, the snack king) -->
        ${
          v === "milton"
            ? `<path class="tongue" d="M96 130 q4 9 8 0 q0 -4 -4 -4 q-4 0 -4 4 z"/>`
            : ""
        }
      </g>

      ${heart}
    </svg>`;
  }

  /* Two corgis curled up asleep together (intro screen). */
  function sleepingPair() {
    return `
    <div class="sleep-pair" id="sleepPair">
      <div class="sleep-zzz" aria-hidden="true">
        <span>z</span><span>z</span><span>z</span>
      </div>
      ${corgi("milton", { sleeping: true, className: "corgi--sleep corgi--left" })}
      ${corgi("mirian", { sleeping: true, className: "corgi--sleep corgi--right" })}
    </div>`;
  }

  /* A small paw print used in transitions / signatures. */
  function pawPrint(cls) {
    return `<svg class="paw-print ${cls || ""}" viewBox="0 0 40 40" aria-hidden="true">
      <ellipse cx="20" cy="26" rx="11" ry="9"/>
      <ellipse cx="9"  cy="15" rx="4" ry="5.5"/>
      <ellipse cx="20" cy="11" rx="4.5" ry="6"/>
      <ellipse cx="31" cy="15" rx="4" ry="5.5"/>
    </svg>`;
  }

  global.Corgi = { one: corgi, sleepingPair, pawPrint };
})(window);
