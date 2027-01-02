<script>
  import SpaceLoadChart from '../SpaceLoadChart.svelte';
</script>

<p>Our Jamuary Space holds 31 Noodles, one for each day of the month. On an iPhone 15 Pro, Safari reloaded the page again and again, then gave up. The screen shows a grid of closed Noodles and a few notes, so we looked at what else was running.</p>

<h2>Before: every instrument started at once</h2>
<p>noodlr loaded every node in the Space, including the ones inside Noodles nobody had opened. Opening the Jamuary link started <strong>35 audio worklets</strong> and made <strong>5,091 audio connections</strong> before the visitor touched anything. Pianos loaded their samples, and effects loaded their WebAssembly engines.</p>
<p>There is a reason for that in a Space you edit. A closed Noodle can still play through its output pipes, so its nodes have to run. Someone looking around a public Space can’t play those nodes.</p>

<h2>After: open a Noodle to load it</h2>
<p>Visitors now load the nodes they can see. On the same page, that means <strong>no audio worklets and 7 audio connections</strong> at the start. Opening a day loads that day. If a visitor can listen, anything cabled to what they see loads too, and the last Noodle they left keeps playing while they look around.</p>
<SpaceLoadChart />

<h2>The leak behind it</h2>
<p>Our first version removed a Noodle’s nodes when you left it, yet memory kept climbing. Each visit left about 3,500 page elements behind. A heap snapshot led to Svelte, the framework noodlr is built with: the version we used could hold on to a component’s data after the component was gone. A newer release fixes that. After updating, the same visits left none.</p>

<h2>What we’ll test next</h2>
<p>These figures come from a simulator, which doesn’t enforce a phone’s memory limit. We still need to repeat them on a real iPhone. Spaces you edit load every node as before. We’re working out how a closed Noodle with no output pipe should rest: 97 of the 119 nodes in the Jamuary Space are in one.</p>
