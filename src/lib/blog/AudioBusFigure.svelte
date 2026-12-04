<script>
  // Where sound goes today versus the Audio Bus and Main Out idea.
  // Both panels show the same Space on a Thawney rig.
  const curve = (/** @type {number} */ x1, /** @type {number} */ y1, /** @type {number} */ x2, /** @type {number} */ y2) =>
    `M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
</script>

<figure class="bus-figure">
  <div class="bus-panels">
    <div class="bus-panel">
      <p class="bus-label">Today</p>
      <h2>No cable means Main</h2>
      <svg viewBox="0 0 360 230" role="img" aria-label="Today: Synth is cabled to Speaker Array and to Reverb. Reverb, Beatbox and Bongos have no output cable, so they play in Main, which comes out of outputs 1 and 2, the front speakers. Synth is heard in the room and at the front.">
        <rect x="4" y="18" width="84" height="30" rx="6" /><text x="14" y="38">Synth</text>
        <rect x="128" y="70" width="84" height="30" rx="6" /><text x="138" y="90">Reverb</text>
        <rect x="4" y="138" width="84" height="30" rx="6" /><text x="14" y="158">Beatbox</text>
        <rect x="4" y="184" width="84" height="30" rx="6" /><text x="14" y="204">Bongos</text>
        <rect class="array" x="250" y="8" width="106" height="50" rx="6" /><text x="258" y="28">Speaker Array</text><text class="small" x="258" y="46">Outputs 1–8</text>
        <path class="cable" d={curve(88, 33, 250, 33)} />
        <path class="cable" d={curve(88, 33, 128, 85)} />
        <rect class="ghost" x="250" y="130" width="106" height="62" rx="6" />
        <text class="warn" x="258" y="150">Main</text>
        <text class="small" x="258" y="166">Outputs 1–2:</text>
        <text class="small" x="258" y="181">front L and R</text>
        <path class="implied" d={curve(212, 85, 250, 150)} />
        <path class="implied" d={curve(88, 153, 250, 160)} />
        <path class="implied" d={curve(88, 199, 250, 172)} />
      </svg>
    </div>
    <div class="bus-panel">
      <p class="bus-label">Idea</p>
      <h2>Audio Bus and Main Out</h2>
      <svg viewBox="0 0 360 230" role="img" aria-label="Idea: Beatbox and Bongos share the wide input of a Drums Audio Bus, which goes to a Main Out node. Reverb also goes to Main Out. Every route is a cable you can see.">
        <rect x="4" y="18" width="84" height="30" rx="6" /><text x="14" y="38">Synth</text>
        <rect x="128" y="70" width="84" height="30" rx="6" /><text x="138" y="90">Reverb</text>
        <rect x="4" y="138" width="84" height="30" rx="6" /><text x="14" y="158">Beatbox</text>
        <rect x="4" y="184" width="84" height="30" rx="6" /><text x="14" y="204">Bongos</text>
        <rect class="array" x="250" y="8" width="106" height="50" rx="6" /><text x="258" y="28">Speaker Array</text><text class="small" x="258" y="46">Outputs 1–8</text>
        <rect class="bus" x="128" y="150" width="96" height="50" rx="6" /><text x="138" y="170">Drums</text><text class="small" x="138" y="188">Audio Bus</text>
        <rect class="wide" x="124" y="158" width="8" height="34" rx="4" />
        <rect class="array" x="250" y="130" width="106" height="62" rx="6" /><text x="258" y="150">Main Out</text><text class="small" x="258" y="166">Plays where you</text><text class="small" x="258" y="181">choose</text>
        <rect class="wide" x="246" y="140" width="8" height="42" rx="4" />
        <path class="cable" d={curve(88, 33, 250, 33)} />
        <path class="cable" d={curve(88, 33, 128, 85)} />
        <path class="cable" d={curve(88, 153, 124, 167)} />
        <path class="cable" d={curve(88, 199, 124, 183)} />
        <path class="cable" d={curve(212, 85, 246, 152)} />
        <path class="cable" d={curve(224, 175, 246, 170)} />
      </svg>
    </div>
  </div>
  <figcaption>
    <span class="item"><span class="legend-line"></span> Cable</span>
    <span class="item"><span class="legend-line dashed"></span> No cable, so the sound goes to Main</span>
    <span class="item"><span class="legend-box"></span> Wide input that takes many cables</span>
  </figcaption>
</figure>

<style>
  figure { margin: 0; padding: clamp(16px, 3vw, 30px); background: #1b1a17; color: #eee4d0; border-radius: 18px; }
  .bus-panels { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(18px, 4vw, 42px); }
  .bus-panel { background: radial-gradient(#6a60534f 1px, transparent 1px) 0 0 / 13px 13px; }
  .bus-label { color: #7aebc1; font: 600 12px/1.3 'IBM Plex Mono', monospace; text-transform: uppercase; letter-spacing: .08em; margin: 0 0 5px; }
  h2 { color: inherit; font: 700 clamp(1rem, 2vw, 1.35rem)/1.3 Figtree, sans-serif; margin: 0; }
  svg { display: block; width: 100%; height: auto; font: 600 12px 'IBM Plex Mono', monospace; }
  rect { fill: #292723; stroke: #857a66; }
  rect.array { stroke: #7aebc1; }
  rect.bus { stroke: #b9a7ff; }
  rect.ghost { fill: none; stroke: #e0b36a; stroke-dasharray: 4 3; }
  rect.wide { fill: #292723; stroke: #7aebc1; stroke-width: 2; }
  .cable { fill: none; stroke: #7aebc1; stroke-width: 2.5; }
  .implied { fill: none; stroke: #e0b36a; stroke-width: 1.5; stroke-dasharray: 4 3; }
  text { fill: #eee4d0; }
  .small { font-size: 10.5px; fill: #dfd3c0; }
  .warn { fill: #e0b36a; }
  figcaption { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 18px; margin-top: 12px; font-size: .84rem; color: #dfd3c0; }
  .item { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
  .legend-line { width: 16px; height: 3px; background: #7aebc1; border-radius: 4px; }
  .dashed { background: repeating-linear-gradient(90deg, #e0b36a 0 4px, transparent 4px 7px); }
  .legend-box { width: 8px; height: 14px; border: 2px solid #7aebc1; border-radius: 4px; }
  @media (max-width: 620px) { .bus-panels { grid-template-columns: 1fr; } }
</style>
