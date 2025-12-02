<script lang="ts">
	import Navbar from '$lib/components/landing/Navbar.svelte';
	import StudentHero from '$lib/components/student/StudentHero.svelte';
	import StudentBenefits from '$lib/components/student/StudentBenefits.svelte';
	import RegistrationPaths from '$lib/components/student/RegistrationPaths.svelte';
	import SelectionCriteria from '$lib/components/student/SelectionCriteria.svelte';
	import StudentFlow from '$lib/components/student/StudentFlow.svelte';
	import Requirements from '$lib/components/student/Requirements.svelte';
	import SchoolProfile from '$lib/components/student/SchoolProfile.svelte';
	import FeeInformation from '$lib/components/student/FeeInformation.svelte';
	import Schedule from '$lib/components/student/Schedule.svelte';
	import FAQ from '$lib/components/student/FAQ.svelte';
	import Contact from '$lib/components/landing/Contact.svelte';
	import Footer from '$lib/components/landing/Footer.svelte';
</script>

<div class="min-h-screen bg-white">
	<Navbar />
	<main>
		<StudentHero />
		<RegistrationPaths />
		<SelectionCriteria />
		<StudentBenefits />
		<StudentFlow />
		<Requirements />
		<SchoolProfile />
		<FeeInformation />
		<Schedule />
		<FAQ />
		<Contact />
	</main>
	<Footer />
</div>
