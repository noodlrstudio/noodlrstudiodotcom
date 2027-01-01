<script>
  // An example chain of clones: each links back one step, and all credit the
  // person who made the first Space.
  const spaces = [
    { label: 'Original', title: 'Late Loops', lines: ['By Ana'], kind: 'first' },
    { label: 'Ben’s clone', title: 'Late Loops (Copy)', lines: ['Cloned from Late Loops', 'Original author: Ana'] },
    { label: 'Cai clones Ben’s', title: 'Late Loops (Copy) (Copy)', lines: ['Cloned from Late Loops (Copy)', 'Original author: Ana'] }
  ];
</script>

<figure class="credit-figure">
  <ol>
    {#each spaces as space (space.label)}
      <li class={space.kind}>
        <p class="label">{space.label}</p>
        <div class="card">
          <p class="title">{space.title}</p>
          {#each space.lines as line (line)}<p class="line">{line}</p>{/each}
        </div>
      </li>
    {/each}
  </ol>
  <figcaption>An example with three people. Each clone links back to the Space it was copied from, and both credit Ana.</figcaption>
</figure>

<style>
  figure { margin: 0; padding: clamp(16px, 3vw, 30px); background: #1b1a17; color: #eee4d0; border-radius: 18px; }
  ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 34px; }
  li { position: relative; display: flex; flex-direction: column; min-width: 0; }
  li + li::before { content: '→'; position: absolute; left: -27px; top: 50%; color: #7aebc1; font: 600 20px/1 'IBM Plex Mono', monospace; }
  .credit-figure .label { margin: 0 0 8px; color: #7aebc1; font: 600 12px/1.3 'IBM Plex Mono', monospace; text-transform: uppercase; letter-spacing: .06em; }
  .card { flex: 1; padding: 14px; background: #292723; border: 1px solid #857a66; border-radius: 12px; }
  .first .card { border-color: #7aebc1; }
  .credit-figure .title { margin: 0 0 8px; font: 700 1rem/1.3 Figtree, sans-serif; overflow-wrap: anywhere; }
  .credit-figure .line { margin: 0 0 3px; color: #cfc4ae; font-size: .85rem; line-height: 1.4; }
  figcaption { margin-top: 18px; color: #cfc4ae; font-size: .85rem; line-height: 1.45; }
  @media (max-width: 620px) {
    ol { grid-template-columns: minmax(0, 1fr); gap: 38px; }
    li + li::before { content: '↓'; left: 14px; top: -29px; }
  }
</style>
