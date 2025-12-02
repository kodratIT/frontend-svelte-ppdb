<script lang="ts">
	import { studentLandingContent } from '$lib/config/studentLanding';

	const paths = studentLandingContent.registrationPaths;
</script>

<section id="paths" class="py-20 bg-white">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="text-center max-w-2xl mx-auto mb-12">
			<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Jalur Pendaftaran</h2>
			<p class="text-lg text-slate-600">
				Pilih jalur pendaftaran yang sesuai dengan kondisi Anda. Setiap jalur memiliki persyaratan
				dan kuota yang berbeda.
			</p>
		</div>

		<!-- Paths Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
			{#each paths as pathItem}
				<div class="group bg-white rounded-xl border-2 border-slate-200 hover:border-amber-500 transition-all duration-300 overflow-hidden hover:shadow-lg">
					<!-- Card Header -->
					<div class="p-6 bg-gradient-to-br from-slate-50 to-white border-b border-slate-100">
						<div class="flex items-center justify-between mb-3">
							<div class="w-12 h-12 bg-slate-900 text-amber-400 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
								{@html pathItem.icon}
							</div>
							<span class="px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-sm font-bold">
								Kuota {pathItem.quota}
							</span>
						</div>
						<h3 class="text-xl font-bold text-slate-900">{pathItem.path}</h3>
					</div>

					<!-- Card Body -->
					<div class="p-6 space-y-5">
						<p class="text-slate-600 leading-relaxed">{pathItem.description}</p>

						<!-- Requirements -->
						<div>
							<h4 class="font-bold text-slate-900 text-sm uppercase tracking-wide mb-3">
								Persyaratan
							</h4>
							<ul class="space-y-2.5">
								{#each pathItem.requirements as req}
									<li class="flex items-start text-sm">
										<svg class="w-4 h-4 text-amber-500 mr-2.5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
										</svg>
										<span class="text-slate-700">{req}</span>
									</li>
								{/each}
							</ul>
						</div>

						<!-- Selection Method -->
						<div class="pt-4 border-t border-slate-200">
							<p class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Metode Seleksi</p>
							<p class="text-sm text-slate-900 font-medium">{pathItem.selectionMethod}</p>
						</div>

						<!-- Fee -->
						<div class="pt-4 border-t border-slate-200">
							<div class="flex items-center justify-between">
								<span class="text-sm font-semibold text-slate-600">Biaya Pendaftaran</span>
								<span class="font-bold text-xl {pathItem.fee === 'GRATIS' ? 'text-green-600' : 'text-slate-900'}">
									{pathItem.fee}
								</span>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
