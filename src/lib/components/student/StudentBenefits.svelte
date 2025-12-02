<script lang="ts">
	import { studentLandingContent } from '$lib/config/studentLanding';

	const features = studentLandingContent.benefits;
</script>

<section id="benefits" class="py-24 bg-white">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-16">
			<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
				Kenapa Daftar Online?
			</h2>
			<p class="text-lg text-slate-600 font-light">
				Nikmati kemudahan dan kenyamanan pendaftaran PPDB secara online dengan berbagai keuntungan
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{#each features as feature}
				<div
					class="bg-white p-8 rounded-lg border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
				>
					<div
						class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-amber-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
					></div>

					<div
						class="w-12 h-12 bg-slate-50 border border-slate-100 text-slate-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-slate-900 group-hover:text-amber-400 transition-colors duration-300"
					>
						{@html feature.icon}
					</div>
					<h3
						class="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors"
					>
						{feature.title}
					</h3>
					<p class="text-slate-600 leading-relaxed text-sm">
						{feature.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>
