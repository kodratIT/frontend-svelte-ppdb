<script lang="ts">
	import Navbar from '$lib/components/landing/Navbar.svelte';
	import Hero from '$lib/components/landing/Hero.svelte';
	import Features from '$lib/components/landing/Features.svelte';
	import Flow from '$lib/components/landing/Flow.svelte';
	import Pricing from '$lib/components/landing/Pricing.svelte';
	import Contact from '$lib/components/landing/Contact.svelte';
	import Footer from '$lib/components/landing/Footer.svelte';
</script>

<div class="min-h-screen bg-white">
	<Navbar />
	<main>
		<Hero />
		<Features />
		<Flow />
		<!-- <Pricing /> -->
		<Contact />
	</main>
	<Footer />
</div>
