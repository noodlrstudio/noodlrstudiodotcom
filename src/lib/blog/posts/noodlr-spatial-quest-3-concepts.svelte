<script>
  import ShotSet from '../ShotSet.svelte';
  const F = 'spatial-concepts';
</script>

<p>What would noodlr feel like if the canvas wasn’t flat? We wanted to find out on a Meta Quest 3, in passthrough, so your own room stays in view. Our rule was that it had to feel like noodlr: calm, fun and good to look at, with the same nodes, Noodles, ports and cables people already know. It also had to work with bare hands and with controllers.</p>

<p>We built twelve small prototypes. Every image below is a screenshot taken in the headset.</p>

<ShotSet folder={F} shots={[{ file: 'lobby', caption: 'The lab’s lobby in the headset: each prototype is a tile. Pinch one to open it.' }]} />

<h2>How we built them</h2>
<p>The prototypes are WebXR pages built with Meta’s Immersive Web SDK. They run in the Quest browser, which reaches a development server on a laptop over USB. The node windows are pictures of the real noodlr nodes, so they look right, though they aren’t the live components yet. The sounds come from simple test synths.</p>
<p>One input layer handles both kinds of input. A pinch and a controller trigger do the same thing, a fingertip and a controller tip both play and pluck, and you can point a ray at anything out of reach. So each idea was built once and works either way.</p>
<p>To take the screenshots, we propped the headset on a stand and gave each prototype scripted demo hands, drawn in lavender, that act out its gestures. A few seconds after your own hands stop moving, the demo hands take over. Real hands and controllers use the same code, and we’re testing them in the headset now.</p>

<h2>1. Noodle Planets</h2>
<ShotSet folder={F} shots={[
  { file: 'planets-4', caption: 'A space as a system of planets: each Noodle is a planet, and its nodes orbit as moons.' },
  { file: 'planets-grab', caption: 'Pinch a moon off one planet to move an idea to another group.' },
  { file: 'planets-unfurl', caption: 'Pinch a planet and its Noodle unfolds into the flat canvas, cables and all.' }
]} />
<p>Each Noodle becomes a planet and its nodes orbit it, so you see the shape of a whole space at once. Pinch a moon and drop it into another orbit to regroup an idea. Pinch a planet and it unfolds into the Noodle exactly as it looks on the canvas, so the 3D view never hides where things really are.</p>
<p>With hands, make a fist on empty space to move the whole system, or two fists to zoom. With controllers, point and pull the trigger to reach moons across the room, and use the grip buttons to move and zoom.</p>

<h2>2. Canvas Wrap</h2>
<ShotSet folder={F} shots={[
  { file: 'wrap-1', caption: 'The canvas wrapped around the desk, with the dot grid, Noodles and cables where you left them.' },
  { file: 'wrap-scroll', caption: 'Pinch empty canvas and sweep to slide your Noodles along the wall.' },
  { file: 'wrap-peel', caption: 'Pinch a node to peel it off the wall toward you.' }
]} />
<p>The canvas you know, wrapped around you as a panorama. Pinch a node to peel it off the wall; let go near the wall to stick it back, or leave it floating by your desk.</p>
<p>This was the one prototype that made us feel sick. Scrolling slid the whole dot grid across most of what you could see, and it kept gliding after you let go. Your body is still, but your eyes say you’re turning. That mismatch is a well-known cause of nausea in VR, and the fine dot pattern made it stronger.</p>
<p>In the second version the grid is fixed to the room. Only the Noodles slide along it. They follow your hand exactly and stop when you stop, and they fade out near the ends of the wall, so nothing moves past the edge of your vision. We dropped the two-handed zoom too, which stretched the whole wall. We haven’t tried this version in the headset yet. The lesson holds for everything else here: keep large surfaces still, and move the content.</p>

<h2>3. Pop-out Instruments</h2>
<ShotSet folder={F} shots={[
  { file: 'inst-strum', caption: 'Strum, pulled out of its node into a glowing harp you sweep with your fingers.' },
  { file: 'inst-bongo', caption: 'Bongos: tap the skins for a hit and a ripple.' },
  { file: 'inst-kal', caption: 'Kalimba: nine tines that chime under a fingertip.' }
]} />
<p>Pinch a node and pull it toward you, and the instrument inside grows out into the air, still joined to its node by a cable. Strum becomes a harp of glowing strings you sweep with a finger. Bongos become two skins to tap, and Kalimba becomes a fan of tines. Pinch the node again to fold the instrument away. With controllers, the controller tip plays like a fingertip.</p>
<p>This is the one people remember. The node window doesn’t change, and the instrument is just what was inside it.</p>

<h2>4. Living Cables</h2>
<ShotSet folder={F} shots={[
  { file: 'cab-draw', caption: 'Draw a cable from an output; it snaps to the nearest input that fits.' },
  { file: 'cab-splice', caption: 'Drop an effect onto a cable to splice it in.' },
  { file: 'cab-after', caption: 'Beads ride each cable on the beat: green for MIDI, lavender for audio.' }
]} />
<p>Patching, with depth. Signal flows from the back of the space toward you and ends at Main Out. Pinch an output and draw a cable, and it snaps to the nearest input that fits. Pinch a plugged input to pull it out and re-patch. Pluck a cable with a fingertip and it wobbles and plays a note. Drop an effect onto a cable and it splices in. With controllers, point at a port and pull the trigger to patch from across the room.</p>

<h2>5. Palm Add Menu</h2>
<ShotSet folder={F} shots={[
  { file: 'pal-open', caption: 'Turn your palm up and tiny nodes bloom above it.' },
  { file: 'pal-pull', caption: 'Pinch one with your other hand and draw it out.' },
  { file: 'pal-done', caption: 'It grows into a full node and connects itself to a neighbour.' }
]} />
<p>The Add menu, in your hand. Turn your palm up and seven tiny nodes bloom above it. Pinch one with your other hand and draw it out, and it grows into a full node. Let go next to a node it can connect to and the cable appears, as auto-connect does on the canvas. On controllers, hold X or Y to open the menu and use the other trigger to draw a node out.</p>

<h2>6. Focus Bubble</h2>
<ShotSet folder={F} shots={[
  { file: 'foc-pull', caption: 'Pull a node in from the constellation.' },
  { file: 'foc-open', caption: 'Strum’s focus view at reading size, playable right on the panel.' },
  { file: 'foc-close', caption: 'Pinch Close focus and the space comes back.' }
]} />
<p>Your space floats around you as a loose constellation of nodes. Reach for one, or point at it, and pull it toward you. When you let go close by, everything else drifts back and dims, and the node opens into its full focus view at reading size. Strum’s strings play right on the panel. Pinch Close focus to bring the space back. This is the quietest of the ideas, and the closest to what we mean by flow.</p>

<h2>7. Gather into a Noodle</h2>
<ShotSet folder={F} shots={[
  { file: 'gat-lasso', caption: 'Pinch empty air and sweep a frame around ideas, even across the room.' },
  { file: 'gat-noodle', caption: 'Let go and they tidy into a Noodle.' },
  { file: 'gat-carry', caption: 'Pinch the title to carry the whole Noodle.' }
]} />
<p>Loose ideas drift in front of you. Pinch empty air and sweep a frame around the ones that belong together. The frame is drawn at their depth, so you can gather things across the room without walking over. Use both hands, or both triggers, to stretch it from two corners. Let go and the ideas tidy into a Noodle, with the same rounded frame and title as on the canvas.</p>

<h2>8. Tape Pool Crate</h2>
<ShotSet folder={F} shots={[
  { file: 'crate-flip', caption: 'Flick the tops of the sleeves to flip through your loops.' },
  { file: 'crate-listen', caption: 'Lift one toward your head to hear it where you hold it.' },
  { file: 'crate-placed', caption: 'Let go over the canvas and it lands as a Tape Loop node.' }
]} />
<p>Your Tape Pool as a record crate on the desk. Flick the tops of the sleeves with a fingertip, or nudge the thumbstick, to flip through your loops. Lift one toward your head and you hear it from where you’re holding it. Let go over the canvas and it becomes a Tape Loop node; drop it back in the crate to file it.</p>

<h2>9. Space Shelf</h2>
<ShotSet folder={F} shots={[
  { file: 'shelf-spin', caption: 'Your spaces as a ring of covers. Sweep to turn it.' },
  { file: 'shelf-peek', caption: 'Pinch a space for a tabletop peek at its Noodles.' },
  { file: 'shelf-dive', caption: 'Pull the peek toward you to dive in.' }
]} />
<p>Your spaces as a ring of covers at arm’s length. Sweep, or push the thumbstick, to turn the ring, and it settles on a space. Pinch one to take it down as a small tabletop of its Noodles, then pull it toward you to dive in.</p>

<h2>10. Jam Circle</h2>
<ShotSet folder={F} shots={[
  { file: 'jam-maya', caption: 'Toss the Kalimba toward Maya and it glides over to her.' },
  { file: 'jam-theo', caption: 'Theo taps hits into the shared loop.' },
  { file: 'jam-tap', caption: 'Tap the ring to drop your own hits on the current step.' }
]} />
<p>Live collaboration around a campfire. Your bandmates sit around the shared loop as glowing orbs with their names, a ripple when they speak, and their hands in their colour when they play. The loop is a ring of light at table height: tap it to add hits in your colour. Toss a node toward someone to hand it over. In this prototype the bandmates are scripted; nothing is connected yet.</p>

<h2>Two that missed the cut</h2>
<ShotSet folder={F} shots={[
  { file: 'river-grip', caption: 'Song River: pull the end of a part to stretch it by four bars.' },
  { file: 'mix-solo', caption: 'Mix Around You: bring a sound to your ear to solo it.' }
]} />
<p>Song River lays out the active song as a glowing river of parts, sized by their bars, that you reorder and stretch by hand. Mix Around You puts every sound around you: distance is level and direction is pan, you bring a sound to your ear to solo it, and you push it away to mute it. Both work, but they feel less like the canvas than the other ten.</p>

<h2>What we learned</h2>
<ul>
  <li>The more it looks like the canvas, the less there is to learn. The ideas that use real node windows, Noodles and cables made sense at once.</li>
  <li>Moving objects is comfortable. Moving the world isn’t. Keep large surfaces fixed to the room.</li>
  <li>Designing for hands and controllers together works when both use the same few actions: pinch or trigger, fingertip or tip, and a ray for anything out of reach.</li>
</ul>

<h2>What’s next</h2>
<p>We’ll test real hands and controllers in every prototype and try the new Canvas Wrap. After that, we want to build Pop-out Instruments with the real, live nodes. These are experiments, not a release plan, and nothing here is in noodlr yet.</p>
