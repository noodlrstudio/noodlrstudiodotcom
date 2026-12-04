<script>
  import AudioBusFigure from '../AudioBusFigure.svelte';
  import SpatialPanPatchFigure from '../SpatialPanPatchFigure.svelte';
  import SpatialPanPatternsFigure from '../SpatialPanPatternsFigure.svelte';
  import SpeakerLayoutFigure from '../SpeakerLayoutFigure.svelte';
</script>

<p>Last week we took noodlr to the Creative Code Jam, run by <a href="https://www.instagram.com/creativecodebristol/">Creative Code Bristol</a>. Robin Thorn brought the speaker system they designed at <a href="https://www.thawney.com">Thawney</a>, a Bristol company that builds <a href="https://www.thawney.com/immersiveaudio">affordable immersive audio</a>: speakers, multichannel amplifiers and spatialising software. The rig we used was laid out as 5.1.2. We wanted players in a noodlr Space to place sounds around that room and move them in time with the music.</p>

<p>Until then, noodlr played a stereo mix and nothing else.</p>

<h2>Opening every output on the sound card</h2>
<p>By default, a browser treats extra channels as surround seats and folds them back into the speakers it expects. noodlr now puts the page’s audio output into discrete mode, so channel 3 means output 3 on the sound card. The sound card choice moved into Mix as a device setting, because it changes every sound on that computer. Sounds you don’t send to the speakers keep playing on outputs 1 and 2.</p>
<p>Each output gets its own safety limiter, and so does the stereo mix on its way to outputs 1 and 2. Speakers at an event are louder than headphones, and a feedback loop or a stuck note should not clip hard into them.</p>

<h2>A room measured in metres</h2>
<p>The Speaker Array node holds up to eight speakers and four sound sources. You type the room’s width and depth, then drag each speaker to where it stands. You can also paste positions in metres from the front-left corner. Last, you mark where the audience is. Panning follows the room’s real proportions, so a long, shallow room pans the way it sounds.</p>
<p>Each speaker has a trim, a mute and a pink-noise test, plus Test all to walk round the room. Alignment delays and turns down the nearer speakers so the sound from every speaker reaches the audience position together. Trims and alignment stay on the device driving the speakers. The Space saves the room and the sound positions.</p>

<h2>The Thawney 5.1.2 preset</h2>
<div class="article-figure">
  <SpeakerLayoutFigure />
</div>
<p>Typing in a layout by hand at an event is slow and easy to get wrong. The Speaker Array now has a Thawney 5.1.2 preset. It places left, right and centre across the front on outputs 1 to 3. Rear left and right go on outputs 5 and 6, and the two high speakers sit on the side walls on outputs 7 and 8. The plan is flat, so the high pair has no height.</p>
<p>The sub is the .1 in 5.1.2, and it sits on output 4. Our first version of the preset placed the seven main speakers and left the sub silent. We fixed that during the jam, and the sub played through the rig that afternoon. The preset sends output 4 its own feed: every source summed and low-passed at 100 Hz, with a trim, mute and test. The sub has no spot on the room plan. Panned like the others, it would carry the bass of nearby sounds and nothing else. The main speakers stay full range, and the sub carries the bass of every sound wherever it moves.</p>

<h2>Moving sounds in time</h2>
<p>Each Speaker Array source has a Motion setting: Still, Circle, Figure 8 or Side to side, with a lap of 1 to 16 bars. The movement follows the Space clock, so every connected device hears a sound pass the same speaker on the same beat. With the clock stopped, it keeps moving at the Space tempo. Positions update on the scheduler tick. They change speaker gains and write nothing to the saved Space while a sound moves.</p>
<p>To place a sound by hand, XY Pad gained MIDI Learn, so a hardware controller can move a source around the room.</p>

<h2>The Spatial Pan node</h2>
<p>Motion on the Speaker Array covers four shapes. We wanted more patterns, and we wanted each moving sound to be its own object on the canvas. Spatial Pan does both.</p>
<div class="article-figure">
  <SpatialPanPatternsFigure />
</div>
<p>It has seven patterns: Orbit, Figure 8, Ping-pong, Spiral, Jump, Drift and Draw. Jump hops to random spots in the room or from speaker to speaker, and can glide or cut. Draw follows a loop you draw on the node’s plan. Presets such as Slow orbit, Speaker hop and Breathing spiral set the pattern, rate and size in one go. A lap or jump takes from a quarter of a bar to 16 bars.</p>
<p>Random jumps have to match on every device in the Space. Each Spatial Pan seeds its random numbers from its own node ID, and every device works out the same jumps from the Space clock. Press Stop and the sound stays where it is, for everyone, until you start it again.</p>

<h2>Sound sources on the canvas</h2>
<div class="article-figure">
  <SpatialPanPatchFigure />
</div>
<p>Our first Spatial Pan sat on its own, away from the cables. A menu on the node picked a Speaker Array and a source letter, A to D. That menu had to match whatever you had cabled into that source. Recable Bongos into Source A and the Spatial Pan moved Bongos instead of Kalimba, and nothing on the canvas showed the link.</p>
<p>The same afternoon we rebuilt it as a node in the cable path. Its Sound In takes the instrument, and its To Speaker Array output goes into one source. The sound passes through unchanged, and the cable sets which source moves. The Speaker Array draws that source with a dashed, locked dot, so nobody can drag it against the pan.</p>
<p>Building it this way meant working within a few rules of audio on the canvas:</p>
<ul>
  <li>Each input takes one cable. A new cable replaces the old one, so a source holds one sound and two Spatial Pans can’t fight over it.</li>
  <li>Spatial Pan has to cable straight into the source. Spatial Pan into a reverb and then into the Speaker Array moves nothing, so effects go before Spatial Pan.</li>
  <li>A Speaker Array has four sources, so four Spatial Pans can move sounds in one room.</li>
</ul>

<h2>Sounds with no cable</h2>
<p>After the jam we asked whether a background stereo mix had been muddying the surround, and found in the code that it could. In noodlr, an audio output with no cable plays in the stereo mix, which we now call Main. With separate speaker outputs on, Main played from outputs 1 and 2. On the Thawney rig those are the front left and right speakers. Every uncabled sound pulled the image to the front, and nothing on the canvas showed it.</p>
<p>One cable can also send a sound two ways. Cable Synth into a Speaker Array source and into Reverb, and the dry Synth moves around the room while its reverb plays from the front. A few sounds, such as Radio and the rehearsal click, skipped Main and its limiter altogether.</p>
<p>The first fix is a Main plays from setting, in Mix and on the Speaker Array. You can choose outputs 1–2, another pair, the whole room, or off on this device. noodlr warns when Main and a Speaker Array share outputs. The same change sends Radio, the rehearsal click and MIDI Pool previews through Main and its limiter. It’s built, and we’ll test it on the Thawney rig before it ships.</p>

<h2>Audio Bus and MIDI Bus</h2>
<div class="article-figure">
  <AudioBusFigure />
</div>
<p>The longer plan is to make every route a cable you can see. An Audio Bus would combine several sounds into one submix with one level, pan, mute and solo. Its wide input takes many cables. Beatbox and Bongos could share one Drums fader, and the bus could feed a Speaker Array source as one moving object.</p>
<p>A Main Out node would put Main on the canvas, so a sound can stay in Main while it also feeds an effect. Small Out tags would show where an uncabled sound ends up. They would appear when they help and stay hidden otherwise, so the canvas stays calm.</p>
<p>We named it Audio Bus to leave room for a MIDI Bus, for filtering and mixing MIDI from several sources. Both need inputs that accept more than one cable. The audio engine can already sum several cables at one input. The editor, the saved document format and save conflict handling all expect one cable per input, so that work comes first. An older noodlr tab left open could also drop a bus’s extra cables, and we need a safeguard for that.</p>

<h2>What’s next</h2>
<p>Main plays from goes out first, then Out tags, then Audio Bus and Main Out. A Speaker Array takes four sources for now. We need to add height to the plan before the high speakers can do more than sit on the side walls.</p>
<p>All of this is in the Speaker Array, Spatial Pan and Mix guides in the noodlr docs. Thanks to Robin for bringing the system and to Creative Code Bristol for having us.</p>
