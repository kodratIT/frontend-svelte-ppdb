<script lang="ts">
	import { studentLandingContent } from '$lib/config/studentLanding';

	const criteria = studentLandingContent.selectionCriteria;

	let activeTab = 'zonasi';
</script>

<section id="criteria" class="py-20 bg-slate-50">
	<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="text-center max-w-2xl mx-auto mb-12">
			<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Kriteria Seleksi</h2>
			<p class="text-lg text-slate-600">
				Sistem penilaian transparan dengan bobot yang jelas untuk setiap jalur pendaftaran
			</p>
		</div>

		<!-- Tab Navigation -->
		<div class="flex flex-wrap justify-center gap-3 mb-10">
			{#each ['zonasi', 'prestasi', 'afirmasi', 'perpindahan'] as tab, index}
				{@const labels = ['Zonasi', 'Prestasi', 'Afirmasi', 'Perpindahan']}
				<button
					onclick={() => (activeTab = tab)}
					class="px-6 py-3 rounded-lg font-semibold text-sm transition-all shadow-sm {activeTab === tab
						? 'bg-slate-900 text-white shadow-lg'
						: 'bg-white text-slate-700 hover:bg-slate-100 hover:shadow'}"
				>
					Jalur {labels[index]}
				</button>
			{/each}
		</div>

		<!-- Criteria Content -->
		<div class="bg-white rounded-xl p-8 shadow-md border border-slate-200">
			{#if activeTab === 'zonasi'}
				<h3 class="text-xl font-bold text-slate-900 mb-8">Bobot Penilaian Jalur Zonasi</h3>
				<div class="space-y-4">
					{#each criteria.zonasi as item}
						<div class="p-5 bg-slate-50 rounded-lg border border-slate-100">
							<div class="flex items-center justify-between gap-6">
								<span class="font-semibold text-slate-900 flex-1">{item.criterion}</span>
								<div class="flex items-center gap-4">
									<div class="w-32 h-2.5 bg-slate-200 rounded-full overflow-hidden">
										<div class="h-full bg-amber-500 rounded-full" style="width: {item.weight}"></div>
									</div>
									<span class="font-bold text-amber-600 text-lg min-w-[60px] text-right">{item.weight}</span>
								</div>
							</div>
						</div>
					{/each}
				</div>
			{:else if activeTab === 'prestasi'}
				<h3 class="text-xl font-bold text-slate-900 mb-8">Bobot Penilaian Jalur Prestasi</h3>
				<div class="space-y-4">
					{#each criteria.prestasi as item}
						<div class="p-5 bg-slate-50 rounded-lg border border-slate-100">
							<div class="flex items-center justify-between gap-6">
								<span class="font-semibold text-slate-900 flex-1">{item.criterion}</span>
								<div class="flex items-center gap-4">
									<div class="w-32 h-2.5 bg-slate-200 rounded-full overflow-hidden">
										<div class="h-full bg-amber-500 rounded-full" style="width: {item.weight}"></div>
									</div>
									<span class="font-bold text-amber-600 text-lg min-w-[60px] text-right">{item.weight}</span>
								</div>
							</div>
						</div>
					{/each}
				</div>
			{:else if activeTab === 'afirmasi'}
				<h3 class="text-xl font-bold text-slate-900 mb-8">Bobot Penilaian Jalur Afirmasi</h3>
				<div class="space-y-4">
					{#each criteria.afirmasi as item}
						<div class="p-5 bg-slate-50 rounded-lg border border-slate-100">
							<div class="flex items-center justify-between gap-6">
								<span class="font-semibold text-slate-900 flex-1">{item.criterion}</span>
								<div class="flex items-center gap-4">
									<div class="w-32 h-2.5 bg-slate-200 rounded-full overflow-hidden">
										<div class="h-full bg-amber-500 rounded-full" style="width: {item.weight}"></div>
									</div>
									<span class="font-bold text-amber-600 text-lg min-w-[60px] text-right">{item.weight}</span>
								</div>
							</div>
						</div>
					{/each}
				</div>
			{:else if activeTab === 'perpindahan'}
				<h3 class="text-xl font-bold text-slate-900 mb-8">Bobot Penilaian Jalur Perpindahan</h3>
				<div class="space-y-4">
					{#each criteria.perpindahan as item}
						<div class="p-5 bg-slate-50 rounded-lg border border-slate-100">
							<div class="flex items-center justify-between gap-6">
								<span class="font-semibold text-slate-900 flex-1">{item.criterion}</span>
								<div class="flex items-center gap-4">
									<div class="w-32 h-2.5 bg-slate-200 rounded-full overflow-hidden">
										<div class="h-full bg-amber-500 rounded-full" style="width: {item.weight}"></div>
									</div>
									<span class="font-bold text-amber-600 text-lg min-w-[60px] text-right">{item.weight}</span>
								</div>
							</div>
						</div>
					{/each}
				</div>
			{/if}

			<!-- Note -->
			<div class="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
				<p class="text-sm text-amber-900">
					<strong>Catatan:</strong> Sistem penilaian ini bersifat transparan dan otomatis. Hasil seleksi
					berdasarkan ranking nilai total dari semua komponen.
				</p>
			</div>
		</div>
	</div>
</section>
