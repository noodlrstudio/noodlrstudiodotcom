<script>
  // The Thawney 5.1.2 preset as the Speaker Array draws it: room-relative
  // positions, sound card output numbers, and the sub, which takes every source rather than a spot.
  const speakers = [
    { name: 'Front left', output: 1, x: 70, y: 50 },
    { name: 'Front right', output: 2, x: 290, y: 50 },
    { name: 'Centre', output: 3, x: 180, y: 50 },
    { name: 'Rear left', output: 5, x: 70, y: 230 },
    { name: 'Rear right', output: 6, x: 290, y: 230 },
    { name: 'High left', output: 7, x: 70, y: 140, high: true },
    { name: 'High right', output: 8, x: 290, y: 140, high: true }
  ];
  const label = speakers.map((s) => `${s.name} on output ${s.output}`).join(', ');
</script>

<figure class="layout-figure">
  <div class="layout-panels">
    <svg viewBox="0 0 360 280" role="img" aria-label={`Thawney 5.1.2 preset: ${label}, and the sub on output 4.`}>
      <rect class="room" x="40" y="20" width="280" height="240" rx="6" />
      <text class="wall" x="180" y="14">Front</text>
      <path class="orbit" d="M 180 140 C 230 95, 250 185, 180 140 C 110 95, 130 185, 180 140" />
      <circle class="listener" cx="180" cy="185" r="9" />
      {#each speakers as speaker (speaker.output)}
        <rect class:high={speaker.high} class="speaker" x={speaker.x - 15} y={speaker.y - 13} width="30" height="26" rx="5" />
        <text x={speaker.x} y={speaker.y + 5}>{speaker.output}</text>
      {/each}
    </svg>
    <div class="sub">
      <p class="layout-label">The .1</p>
      <p class="sub-box"><strong>4</strong> Sub</p>
      <p class="sub-note">Every source, summed and low-passed at 100 Hz</p>
    </div>
  </div>
  <figcaption>
    <span class="item"><span class="key"></span> Speaker and its output</span>
    <span class="item"><span class="key high"></span> High speaker, placed without height</span>
    <span class="item"><span class="key dot"></span> Audience position</span>
    <span class="item"><span class="key path"></span> A Spatial Pan figure 8</span>
  </figcaption>
</figure>

<style>
  figure { margin: 0; padding: clamp(16px, 3vw, 30px); background: #1b1a17; color: #eee4d0; border-radius: 18px; }
  .layout-panels { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 1fr); gap: clamp(16px, 3vw, 32px); align-items: center; }
  svg { display: block; width: 100%; height: auto; font: 600 14px 'IBM Plex Mono', monospace; background: radial-gradient(#6a60534f 1px, transparent 1px) 0 0 / 13px 13px; }
  .room { fill: none; stroke: #857a66; stroke-dasharray: 4 4; }
  .wall { fill: #9e9485; font-size: 11px; text-anchor: middle; text-transform: uppercase; letter-spacing: .08em; }
  .orbit { fill: none; stroke: #7aebc1; stroke-width: 2; opacity: .7; }
  .listener { fill: #9e9485; }
  .speaker { fill: #292723; stroke: #eee4d0; stroke-width: 1.5; }
  .speaker.high { stroke: #7aebc1; stroke-dasharray: 3 2; }
  text { fill: #eee4d0; text-anchor: middle; }
  .layout-label { color: #7aebc1; font: 600 12px/1.3 'IBM Plex Mono', monospace; text-transform: uppercase; letter-spacing: .08em; margin: 0 0 8px; }
  .sub-box { margin: 0; padding: 12px; border: 1.5px solid #eee4d0; border-radius: 8px; background: #292723; font: 600 14px 'IBM Plex Mono', monospace; }
  .sub-box strong { margin-right: 6px; }
  .sub-note { margin: 8px 0 0; font-size: .84rem; color: #dfd3c0; }
  figcaption { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 18px; margin-top: 12px; font-size: .84rem; color: #dfd3c0; }
  .item { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
  .key { width: 14px; height: 12px; border: 1.5px solid #eee4d0; border-radius: 3px; }
  .key.high { border-color: #7aebc1; border-style: dashed; }
  .key.dot { width: 10px; height: 10px; border: 0; border-radius: 50%; background: #9e9485; }
  .key.path { width: 16px; height: 3px; border: 0; background: #7aebc1; }
  @media (max-width: 620px) { .layout-panels { grid-template-columns: 1fr; } }
</style>
