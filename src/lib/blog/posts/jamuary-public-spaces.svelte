<script>
  import CloneCreditFigure from '../CloneCreditFigure.svelte';
  import ShotSet from '../ShotSet.svelte';

  const space = 'https://noodlr.xyz/s/jamuary';
</script>

<p>Jamuary means making a jam every day in January. This year we’re doing it in noodlr, and we’ve put the whole month in one Space: 31 days, each with its own instruments and its own brief. It’s public at <a href={space}>noodlr.xyz/s/jamuary</a>. You can look around it now, then clone it and play along.</p>

<ShotSet
  folder="jamuary"
  shots={[
    { file: 'space', caption: 'The Jamuary Space on 1 January 2027. Each row is a week, and each green shape is a day.' },
    { file: 'week-two', caption: 'Weeks 2, 3 and 4. Each week has its own theme.' },
    { file: 'rules', caption: 'The house rules, pinned to the canvas.' }
  ]}
/>

<h2>A month of jams on one canvas</h2>
<p>Each day is a Noodle, our name for a group of nodes that folds up into one shape. Inside is a small set of instruments and a note telling you what to do with them. Most briefs set you a limit:</p>
<ul>
  <li><strong>Day 1, First Light.</strong> Kalimba and Reverb. Five notes only, with the Reverb up further than feels sensible.</li>
  <li><strong>Day 2, Bongo Fury.</strong> Bongos, Cowbell and Crunch. No melody allowed.</li>
  <li><strong>Day 9, Kitchen Kit.</strong> Tape Recorder and Sampler. Build a drum kit from mugs, pans and drawers.</li>
  <li><strong>Day 13, Phase Shift.</strong> Two Sequencers and two Synths. Start them together, then nudge one until they drift apart, Steve Reich style.</li>
  <li><strong>Day 15, One-Finger Jam.</strong> Play a Synth from the XY Pad and never touch another control.</li>
  <li><strong>Day 22, Long-Distance Duet.</strong> One of you takes BeatBox, the other Kalimba. Swap halfway through.</li>
</ul>
<p>Three rules run through the month: set a 20-minute limit, record one take, and save a Tape Loop every day. The loops are for the finale. Day 30 packs the best of them into samples, and day 31, The Megajam, mixes the whole month live in one take.</p>
<p>You can start on any day. Some need a microphone, a friend or a piece of hardware, and the note says so.</p>

<h2>One link to the whole Space</h2>
<p>Jamuary is a Public Space. Anyone with the link can open it in a browser without an account, then pan and zoom around the Play canvas. Visitors can’t move anything or play the instruments, and the Plan, chat and comments stay with the Space’s members.</p>
<p>You can do the same with a Space of your own. Open Share, set General Access to Public and choose the name at the end of the link. Look + Listen lets visitors who are signed in play back your recordings. Look only keeps the Space silent.</p>

<h2>Clone it and make it yours</h2>
<p>To play a day, sign in, open the Jamuary Space and choose Clone this space. noodlr makes a private copy in your own Spaces, with the nodes, cables, Noodles, notes, songs and pictures in place. Swap the Kalimba for a Piano or rewrite the brief. Nothing you do in your copy changes ours. During January, My Spaces has a Jamuary card that takes you there.</p>
<p>Cloning is the owner’s choice. It’s off on every Public Space until they turn on Allow cloning in Share. The Plan, chat, comments and members never come across.</p>
<p>A clone doesn’t copy the recordings. It plays them from the original, so they go silent if the owner deletes that Space, makes it private or sets it to Look only. Anything you record in your clone belongs to your clone.</p>

<h2>Credit for whoever made it first</h2>
<p>Once a Space can be copied, people need a way back to the person who made it. Every clone now shows the Space it came from and its original author. Clone someone’s clone and the credit still goes to the first author. Nobody can edit it.</p>
<div class="article-figure">
  <CloneCreditFigure />
</div>
<p>The clone doesn’t store the author’s name. It keeps a reference to their account, and noodlr looks the name up each time, following their profile’s Visibility setting. If they make their profile private or leave noodlr, their name comes off every clone, which then says “Original author unknown”. It doesn’t say which of the two happened.</p>
<p>We wanted this working before many people had cloned a Space. If an original was deleted before we recorded its author, we’d have no way to credit them afterwards.</p>

<h2>Join in</h2>
<p><a href={space}>Open the Jamuary Space</a>, pick a day and give yourself 20 minutes. We’re posting our jams through January on Instagram at <a href="https://www.instagram.com/noodlrstudio/">@noodlrstudio</a>. Tag yours <strong>#jamuary2027</strong> and <strong>#noodlr</strong> so we can hear them.</p>
