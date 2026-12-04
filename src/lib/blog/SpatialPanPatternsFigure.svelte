<script>
  // Spatial Pan's seven patterns, drawn as paths around a small room.
  // Shapes are illustrations; the node works them out from the Space clock.
  const c = 50;
  /** @param {(t: number) => [number, number]} f */
  const trace = (f, steps = 96) =>
    Array.from({ length: steps + 1 }, (_, i) => f(i / steps))
      .map(([x, y], i) => `${i ? 'L' : 'M'} ${(c + x).toFixed(1)} ${(c + y).toFixed(1)}`)
      .join(' ');
  const tau = Math.PI * 2;
  const patterns = [
    { name: 'Orbit', note: 'Circles the room', path: trace((t) => [30 * Math.sin(t * tau), -30 * Math.cos(t * tau)]) },
    { name: 'Figure 8', note: 'Crosses the middle', path: trace((t) => [34 * Math.sin(t * tau), 16 * Math.sin(2 * t * tau)]) },
    { name: 'Ping-pong', note: 'Left to right', path: 'M 16 50 L 84 50', arrows: true },
    { name: 'Spiral', note: 'In and out again', path: trace((t) => { const r = 6 + 26 * Math.abs(Math.sin(t * Math.PI)); return [r * Math.sin(t * tau * 3), -r * Math.cos(t * tau * 3)]; }, 180) },
    { name: 'Jump', note: 'Hops between spots', dots: [[24, 30], [74, 26], [64, 74], [30, 66]] },
    { name: 'Drift', note: 'Wanders slowly', path: trace((t) => [28 * Math.sin(t * tau) + 5 * Math.sin(t * tau * 3), 20 * Math.sin(t * tau * 2 + 1)]) },
    { name: 'Draw', note: 'A loop you draw', path: 'M 22 60 C 18 30, 44 18, 56 32 S 86 30, 80 56 S 52 86, 40 74 S 26 76, 22 60 Z' }
  ];
</script>

<figure class="patterns-figure">
  <p class="patterns-label">Spatial Pan patterns</p>
  <ul>
    {#each patterns as pattern (pattern.name)}
      <li>
        <svg viewBox="0 0 100 100" role="img" aria-label={`${pattern.name}: ${pattern.note}`}>
          <rect x="6" y="6" width="88" height="88" rx="6" />
          {#if pattern.dots}
            <path class="hop" d={`M ${pattern.dots.map(([x, y]) => `${x} ${y}`).join(' L ')} Z`} />
            {#each pattern.dots as [x, y] (`${x}-${y}`)}
              <circle class="spot" cx={x} cy={y} r="4.5" />
            {/each}
          {:else}
            <path class="trail" d={pattern.path} />
          {/if}
          {#if pattern.arrows}
            <path class="trail" d="M 22 44 L 16 50 L 22 56 M 78 44 L 84 50 L 78 56" />
          {/if}
        </svg>
        <p><strong>{pattern.name}</strong>{pattern.note}</p>
      </li>
    {/each}
  </ul>
</figure>

<style>
  figure { margin: 0; padding: clamp(16px, 3vw, 30px); background: #1b1a17; color: #eee4d0; border-radius: 18px; }
  .patterns-label { color: #7aebc1; font: 600 12px/1.3 'IBM Plex Mono', monospace; text-transform: uppercase; letter-spacing: .08em; margin: 0 0 14px; }
  ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 16px 14px; }
  li { margin: 0; }
  svg { display: block; width: 100%; height: auto; }
  rect { fill: #292723; stroke: #857a66; stroke-dasharray: 3 3; }
  .trail { fill: none; stroke: #7aebc1; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
  .hop { fill: none; stroke: #9e9485; stroke-width: 1.5; stroke-dasharray: 3 3; }
  .spot { fill: #7aebc1; }
  @media (max-width: 620px) { ul { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  p { margin: 8px 0 0; font-size: .8rem; line-height: 1.35; color: #dfd3c0; }
  strong { display: block; color: #eee4d0; font: 600 .8rem 'IBM Plex Mono', monospace; }
</style>
