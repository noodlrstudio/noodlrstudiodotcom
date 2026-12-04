<script>
  import { base } from '$app/paths';
  /** @type {{ folder: string, shots: { file: string, caption: string }[] }} */
  let { folder, shots } = $props();
  const src = (/** @type {string} */ file) => `${base}/blog/${folder}/${file}.jpg`;
</script>

<div class="shot-set">
  {#each shots as shot, i (shot.file)}
    <figure class:lead={i === 0}>
      <a href={src(shot.file)}><img src={src(shot.file)} alt={shot.caption} loading={i === 0 ? 'eager' : 'lazy'} width={i === 0 ? 1200 : 800} height={i === 0 ? 900 : 600} /></a>
      <figcaption>{shot.caption}</figcaption>
    </figure>
  {/each}
</div>
