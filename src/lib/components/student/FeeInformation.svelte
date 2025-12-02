<script lang="ts">
	import { studentLandingContent } from '$lib/config/studentLanding';

	const { fees } = studentLandingContent;
</script>

<section id="fees" class="py-20 bg-white">
	<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="text-center max-w-2xl mx-auto mb-12">
			<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Informasi Biaya</h2>
			<p class="text-lg text-slate-600">
				Rincian biaya transparan untuk membantu Anda merencanakan pendidikan di SMAN 01 Z
			</p>
		</div>

		<!-- Fee Cards Grid -->
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
			<!-- Registration Fees -->
			<div class="bg-white rounded-xl p-6 lg:p-8 border-2 border-slate-200 shadow-sm hover:shadow-md transition-shadow">
				<div class="flex items-center mb-6">
					<div class="w-12 h-12 bg-amber-500 text-white rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
						</svg>
					</div>
					<h3 class="text-xl font-bold text-slate-900">Biaya Pendaftaran</h3>
				</div>
				<div class="space-y-3">
					{#each fees.registration as fee}
						<div class="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
							<div class="flex-1">
								<p class="font-semibold text-slate-900 text-sm">{fee.item}</p>
								<p class="text-xs text-slate-500 mt-0.5">{fee.note}</p>
							</div>
							<span class="font-bold text-lg ml-4 {fee.amount === 'GRATIS' ? 'text-green-600' : 'text-slate-900'}">
								{fee.amount}
							</span>
						</div>
					{/each}
				</div>
			</div>

			<!-- School Fees -->
			<div class="bg-white rounded-xl p-6 lg:p-8 border-2 border-slate-200 shadow-sm hover:shadow-md transition-shadow">
				<div class="flex items-center mb-6">
					<div class="w-12 h-12 bg-slate-900 text-amber-400 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
					<h3 class="text-xl font-bold text-slate-900">Biaya Sekolah</h3>
				</div>
				<div class="space-y-3">
					{#each fees.school as fee}
						<div class="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
							<div class="flex-1">
								<p class="font-semibold text-slate-900 text-sm">{fee.item}</p>
								<p class="text-xs text-slate-500 mt-0.5">{fee.note}</p>
							</div>
							<span class="font-bold text-lg ml-4 text-slate-900">{fee.amount}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>

		<!-- Total Estimate -->
		<div class="mt-8 p-6 bg-amber-50 border-2 border-amber-200 rounded-xl">
			<div class="flex items-start gap-4">
				<svg class="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
				</svg>
				<div class="flex-1">
					<h4 class="font-bold text-amber-900 mb-3 text-lg">Perkiraan Total Biaya Awal</h4>
					<div class="space-y-2">
						<p class="text-sm text-amber-800">
							<strong>Jalur GRATIS (Zonasi/Afirmasi):</strong> ±Rp 1.950.000
							<span class="block text-xs mt-0.5 text-amber-700">Biaya pengembangan + Seragam + Buku</span>
						</p>
						<p class="text-sm text-amber-800">
							<strong>Jalur BERBAYAR (Prestasi/Perpindahan):</strong> ±Rp 2.050.000
							<span class="block text-xs mt-0.5 text-amber-700">+ Biaya pendaftaran Rp 100.000</span>
						</p>
					</div>
					<p class="text-xs text-amber-700 mt-4 italic">
						*SPP GRATIS karena sekolah negeri. Biaya kegiatan opsional belum termasuk.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
