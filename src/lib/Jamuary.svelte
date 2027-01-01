<script>
  const instagram = 'https://www.instagram.com/noodlrstudio/';
  const launchPost = 'https://www.instagram.com/p/DhnvF9mJOk3/';
  const play = 'https://noodlr.xyz';

  // The noodlr mark, from static/noodlr-icon.svg.
  const mark = 'M658.179,529.21 C655.815,521.151 648.347,491.11 642.441,475.505 C636.527,459.899 626.32,440.009 618.762,425.178 C611.204,410.346 600.457,391.05 592.036,376.63 C583.608,362.211 571.96,343.145 562.578,329.072 C553.204,314.999 540.018,296.246 529.503,282.799 C518.981,269.344 504.331,251.068 492.435,239.41 C480.539,227.751 463.863,212.944 450.188,205.059 C436.514,197.166 416.573,189.989 401.27,186.817 C385.959,183.645 363.736,182.178 348.148,183.892 C332.552,185.614 311.583,191.604 297.33,198.261 C283.086,204.919 265.103,217.006 253.17,228.27 C241.244,239.533 226.024,258.781 217.805,273.356 C209.587,287.932 202.12,308.885 198.375,325.438 C194.63,341.983 193.691,365.787 192.851,383.683 C192.003,401.588 192.746,426.463 192.746,444.755 C192.746,463.055 192.836,487.361 192.866,505.636 C192.896,523.912 192.948,548.292 192.941,566.568 C192.933,584.851 192.851,609.248 192.821,627.515 C192.791,645.782 192.4,670.221 192.723,688.372 C193.046,706.516 192.048,731.531 194.99,748.504 C197.932,765.478 203.561,788.557 212.342,801.517 C221.123,814.486 239.48,829.112 253.53,834.937 C267.572,840.754 291.109,842.822 305.984,840.342 C320.867,837.862 342.256,829.301 352.726,818.417 C363.188,807.524 372.3,784.058 375.767,767.752 C379.234,751.446 377.568,726.719 375.857,709.713 C374.138,692.706 368.134,670.888 364.337,654.352 C360.539,637.823 353.732,616.376 350.542,599.501 C347.345,582.635 343.502,559.383 343.052,541.882 C342.602,524.39 341.971,498.031 347.555,482.862 C353.131,467.685 367.631,448.364 380.255,440.726 C392.871,433.096 417.473,428.885 431.681,431.959 C445.888,435.032 466.084,448.668 474.978,461.217 C483.879,473.774 487.947,498.682 490.994,515.631 C494.041,532.588 493.816,556.631 495.287,574.214 C496.758,591.797 498.101,615.791 500.803,632.838 C503.505,649.894 508.248,671.926 513.292,687.895 C518.343,703.863 526.388,724.626 534.456,739.284 C542.524,753.943 555.719,773.717 567.066,785.607 C578.414,797.505 596.089,811.586 610.116,818.557 C624.143,825.527 645.233,830.323 660.573,832.07 C675.914,833.816 697.251,833.24 712.374,830.199 C727.49,827.151 748.204,820.098 761.375,811.784 C774.539,803.462 790.908,787.947 800.162,774.731 C809.424,761.523 818.377,739.894 823.09,723.712 C827.796,707.521 830.19,684.442 831.579,666.81 C832.96,649.177 832.209,624.376 832.314,606.15 C832.427,587.924 832.314,563.56 832.307,545.285 C832.299,527.01 832.262,502.613 832.269,484.321 C832.277,466.021 832.57,441.475 832.382,423.315 C832.194,405.147 832.997,380.66 831.031,363.225 C829.072,345.798 826.04,322.002 819.293,307.105 C812.546,292.217 798.594,272.639 786.06,263.955 C773.526,255.271 750.846,249.47 735.715,249.215 C720.585,248.959 692.778,260.297 685.198,262.249';

  // The Jamuary poster, redrawn. Each letter block hangs on its own cable:
  // x/y is where the cable meets the block, which is also the point it sways around.
  const letters = [
    { char: 'J', x: 92, y: 380, w: 132, tilt: -4, fill: '#ff5a36', ink: '#fff6e3', cable: 'M92 375 L240 790' },
    { char: 'A', x: 220, y: 440, w: 132, tilt: 3, fill: '#1e1e1e', ink: '#fff6e3', cable: 'M220 435 C165 590 385 600 340 790' },
    { char: 'M', x: 402, y: 350, w: 186, tilt: -2, fill: '#ffd65a', ink: '#1e1e1e', cable: 'M402 345 C455 520 375 610 440 790' },
    { char: 'U', x: 560, y: 420, w: 132, tilt: 3, fill: '#fff6e3', ink: '#1e1e1e', cable: 'M560 415 C480 590 595 600 540 790' },
    { char: 'A', x: 717, y: 345, w: 132, tilt: -3, fill: '#ff5a36', ink: '#fff6e3', cable: 'M717 340 C765 540 570 590 640 790' },
    { char: 'R', x: 846, y: 435, w: 132, tilt: 3, fill: '#1e1e1e', ink: '#fff6e3', cable: 'M846 430 C765 600 790 610 740 790' },
    { char: 'Y', x: 1003, y: 370, w: 132, tilt: -3, fill: '#ffd65a', ink: '#1e1e1e', cable: 'M1003 365 C1045 560 790 580 840 790' }
  ];
</script>

<section class="jam" id="jamuary" aria-labelledby="jamuary-title">
  <div class="jam-inner">
    <svg class="poster" viewBox="0 0 1080 960" role="img" aria-label="Jamuary, powered by noodlr">
      {#each letters as l}
        <path d={l.cable} fill="none" stroke={l.fill} stroke-width="20" />
      {/each}
      {#each letters as l, i}
        <g transform="translate({l.x} {l.y}) rotate({l.tilt})">
          <g class="sway" style="--i:{i}">
            <rect x={-l.w / 2} y="-330" width={l.w} height="334" rx="32" fill={l.fill} />
            <text y="-62" text-anchor="middle" fill={l.ink}>{l.char}</text>
          </g>
        </g>
      {/each}
      <rect x="160" y="790" width="760" height="150" rx="40" fill="#1e1e1e" />
      {#each letters as _, i}
        <circle cx={240 + i * 100} cy="790" r="17" fill="#b7a2ff" stroke="#1e1e1e" stroke-width="9" />
      {/each}
      <text class="powered" x="533" y="884" text-anchor="end">Powered by</text>
      <path d={mark} transform="translate(543 814) scale(.1)" fill="none" stroke="#fff6e3" stroke-width="69.5" stroke-linecap="round" stroke-linejoin="round" />
      <text class="powered name" x="651" y="884">noodlr.</text>
    </svg>

    <div class="copy">
      <span class="label">Jamuary · 1 to 31 January 2027</span>
      <h2 id="jamuary-title">A new jam every day in January.</h2>
      <p>We're making an impromptu piece of music in noodlr every single day this month. Follow <a href={instagram} target="_blank" rel="noopener">@noodlrstudio</a> to hear all 31 tracks as they land.</p>
      <p>Then make your own. Tag us in your jams with <b>#jamuary2027</b> and <b>#noodlr</b>. We'd love to hear them!</p>
      <div class="actions">
        <a class="go solid" href={launchPost} target="_blank" rel="noopener">See it on Instagram <span aria-hidden="true">↗</span></a>
        <a class="go" href={play} target="_blank" rel="noopener">Start a jam <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </div>
</section>

<style>
  .jam { background: #b7a2ff; color: #1e1e1e; padding: clamp(48px, 7vw, 88px) max(16px, env(safe-area-inset-right, 0px)) clamp(48px, 7vw, 88px) max(16px, env(safe-area-inset-left, 0px)); scroll-margin-top: 72px; }
  .jam-inner { max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(28px, 5vw, 72px); align-items: center; }
  .poster { display: block; width: 100%; height: auto; overflow: visible; }
  .poster text { font: 400 250px/1 'Anton', Impact, sans-serif; }
  .poster .powered { font: 400 50px/1 var(--body); fill: #fff6e3; }
  .poster .name { font-weight: 700; }
  .sway { animation: sway 3.6s ease-in-out calc(var(--i) * -.7s) infinite alternate; }
  @keyframes sway { from { transform: rotate(-1.6deg); } to { transform: rotate(1.6deg); } }
  .label { font: 600 12px/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
  h2 { font: 800 clamp(2rem, 4.2vw, 3.7rem)/1.02 var(--display); letter-spacing: -.04em; margin: 14px 0 20px; text-wrap: balance; }
  p { margin: 0 0 14px; max-width: 46ch; font-size: clamp(1.05rem, 1.4vw, 1.2rem); }
  p a { color: inherit; font-weight: 700; text-underline-offset: 3px; }
  .actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
  .go { display: inline-flex; align-items: center; gap: 9px; height: 48px; padding: 0 22px; border-radius: 24px; border: 2px solid #1e1e1e; font: 600 15px/1 var(--body); text-decoration: none; color: inherit; white-space: nowrap; transition: transform .2s; }
  .go:hover { transform: translateY(-2px); }
  .go.solid { background: #1e1e1e; color: #fff6e3; }
  .jam :focus-visible { outline-color: #1e1e1e; }
  @media (max-width: 860px) { .jam-inner { grid-template-columns: 1fr; } }
  @media (prefers-reduced-motion: reduce) { .sway { animation: none; } .go { transition: none; } }
</style>
