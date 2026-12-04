<script>
  // Before and after for Spatial Pan: a menu that named a source, then a
  // node that sits in the cable path so the cable names the source.
  const box = { w: 96, h: 30 };
  const array = { x: 262, y: 34, w: 94, h: 118 };
  const sourceY = (/** @type {number} */ i) => array.y + 34 + i * 30;
  const curve = (/** @type {number} */ x1, /** @type {number} */ y1, /** @type {number} */ x2, /** @type {number} */ y2) =>
    `M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
</script>

<figure class="pan-figure">
  <div class="pan-panels">
    <div class="pan-panel">
      <p class="pan-label">First version</p>
      <h2>A menu picks the source</h2>
      <svg viewBox="0 0 360 200" role="img" aria-label="First version: Kalimba and Bongos are cabled straight into Speaker Array sources A and B. A separate Spatial Pan, with no cables, has a menu set to Source A.">
        <rect x="4" y="34" width={box.w} height={box.h} rx="6" />
        <text x="14" y="54">Kalimba</text>
        <rect x="4" y="84" width={box.w} height={box.h} rx="6" />
        <text x="14" y="104">Bongos</text>
        <path class="cable" d={curve(100, 49, array.x, sourceY(0))} />
        <path class="cable" d={curve(100, 99, array.x, sourceY(1))} />
        <rect class="pan" x="104" y="146" width="120" height="44" rx="6" />
        <text x="114" y="164">Spatial Pan</text>
        <text class="small" x="114" y="181">Moves: Source A ▾</text>
        <path class="menu-link" d={`M 224 168 C 250 168, 244 ${sourceY(0)}, ${array.x - 8} ${sourceY(0)}`} />
        <rect x={array.x} y={array.y} width={array.w} height={array.h} rx="6" />
        <text class="small" x={array.x + 8} y={array.y + 18}>Speaker Array</text>
        {#each ['A', 'B', 'C', 'D'] as letter, i (letter)}
          <circle cx={array.x} cy={sourceY(i)} r="4" />
          <text class="small" x={array.x + 12} y={sourceY(i) + 4}>Source {letter}</text>
        {/each}
      </svg>
    </div>
    <div class="pan-panel">
      <p class="pan-label">Now</p>
      <h2>A cable picks the source</h2>
      <svg viewBox="0 0 360 200" role="img" aria-label="Now: Kalimba goes into a Spatial Pan set to Figure 8 and on into Source A. Bongos goes into a Spatial Pan set to Ping-pong and on into Source B.">
        <rect x="4" y="34" width="70" height={box.h} rx="6" />
        <text x="12" y="54">Kalimba</text>
        <rect x="4" y="114" width="70" height={box.h} rx="6" />
        <text x="12" y="134">Bongos</text>
        <path class="cable live" d={curve(74, 49, 108, 49)} />
        <path class="cable live" d={curve(74, 129, 108, 129)} />
        <rect class="pan" x="108" y="28" width="116" height="42" rx="6" />
        <text x="116" y="46">Spatial Pan</text>
        <text class="small accent" x="116" y="62">Figure 8</text>
        <rect class="pan" x="108" y="108" width="116" height="42" rx="6" />
        <text x="116" y="126">Spatial Pan</text>
        <text class="small accent" x="116" y="142">Ping-pong</text>
        <path class="cable live" d={curve(224, 49, array.x, sourceY(0))} />
        <path class="cable live" d={curve(224, 129, array.x, sourceY(1))} />
        <rect x={array.x} y={array.y} width={array.w} height={array.h} rx="6" />
        <text class="small" x={array.x + 8} y={array.y + 18}>Speaker Array</text>
        {#each ['A', 'B', 'C', 'D'] as letter, i (letter)}
          <circle class:live={i < 2} cx={array.x} cy={sourceY(i)} r="4" />
          <text class="small" x={array.x + 12} y={sourceY(i) + 4}>Source {letter}</text>
        {/each}
      </svg>
    </div>
  </div>
  <figcaption>
    <span class="item"><span class="legend-line"></span> Sound through a Spatial Pan</span>
    <span class="item"><span class="legend-line quiet"></span> Plain audio cable</span>
    <span class="item"><span class="legend-line dashed"></span> Menu choice, not a cable</span>
  </figcaption>
</figure>

<style>
  figure { margin: 0; padding: clamp(16px, 3vw, 30px); background: #1b1a17; color: #eee4d0; border-radius: 18px; }
  .pan-panels { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(18px, 4vw, 42px); }
  .pan-panel { background: radial-gradient(#6a60534f 1px, transparent 1px) 0 0 / 13px 13px; }
  .pan-label { color: #7aebc1; font: 600 12px/1.3 'IBM Plex Mono', monospace; text-transform: uppercase; letter-spacing: .08em; margin: 0 0 5px; }
  h2 { color: inherit; font: 700 clamp(1rem, 2vw, 1.35rem)/1.3 Figtree, sans-serif; margin: 0; }
  svg { display: block; width: 100%; height: auto; font: 600 12px 'IBM Plex Mono', monospace; }
  rect { fill: #292723; stroke: #857a66; }
  rect.pan { stroke: #7aebc1; }
  .cable { fill: none; stroke: #9e9485; stroke-width: 2; }
  .cable.live { stroke: #7aebc1; stroke-width: 3; }
  .menu-link { fill: none; stroke: #e0b36a; stroke-width: 1.5; stroke-dasharray: 4 3; }
  circle { fill: #9e9485; }
  circle.live { fill: #7aebc1; }
  text { fill: #eee4d0; }
  .small { font-size: 10.5px; fill: #dfd3c0; }
  .accent { fill: #7aebc1; }
  figcaption { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 18px; margin-top: 12px; font-size: .84rem; color: #dfd3c0; }
  .item { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
  .legend-line { width: 16px; height: 3px; background: #7aebc1; border-radius: 4px; }
  .quiet { background: #9e9485; }
  .dashed { background: repeating-linear-gradient(90deg, #e0b36a 0 4px, transparent 4px 7px); }
  @media (max-width: 620px) { .pan-panels { grid-template-columns: 1fr; } }
</style>
