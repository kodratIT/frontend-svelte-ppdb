<script lang="ts">
	import { studentLandingContent } from '$lib/config/studentLanding';

	const requirements = studentLandingContent.requirements;
</script>

<section id="requirements" class="py-24 bg-white">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-16">
			<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
				Persyaratan Dokumen
			</h2>
			<p class="text-lg text-slate-600 font-light">
				Siapkan dokumen-dokumen berikut dalam format digital (scan/foto) untuk proses pendaftaran
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each requirements as req}
				<div
					class="bg-slate-50 p-6 rounded-lg border border-slate-200 hover:border-amber-500 transition-colors"
				>
					<div
						class="w-12 h-12 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center mb-4"
					>
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
							/>
						</svg>
					</div>
					<h3 class="text-lg font-bold text-slate-900 mb-2">{req.title}</h3>
					<p class="text-sm text-slate-600">{req.description}</p>
				</div>
			{/each}
		</div>

		<div class="mt-12 p-6 bg-amber-50 border border-amber-200 rounded-lg">
			<div class="flex items-start">
				<div class="flex-shrink-0">
					<svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
						/>
					</svg>
				</div>
				<div class="ml-3">
					<h3 class="text-sm font-bold text-amber-900">Catatan Penting</h3>
					<p class="text-sm text-amber-800 mt-1">
						Pastikan semua dokumen terlihat jelas dan terbaca. Format file yang diterima: JPG, PNG,
						atau PDF (max 2MB per file).
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
