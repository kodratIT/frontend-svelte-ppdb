<script lang="ts">
	import { studentLandingContent } from '$lib/config/studentLanding';

	const schedule = studentLandingContent.schedule;
</script>

<section id="schedule" class="py-24 bg-slate-50">
	<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-16">
			<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
				Jadwal Penting
			</h2>
			<p class="text-lg text-slate-600 font-light">
				Catat tanggal-tanggal penting dalam proses PPDB agar Anda tidak melewatkan setiap tahapan
			</p>
		</div>

		<div class="space-y-6">
			{#each schedule as item, index}
				<div
					class="relative bg-white p-6 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
				>
					<div class="flex items-start gap-6">
						<div
							class="flex-shrink-0 w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg shadow-slate-900/20"
						>
							{index + 1}
						</div>
						<div class="flex-1">
							<div class="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
								<h3 class="text-xl font-bold text-slate-900">{item.phase}</h3>
								<div
									class="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm font-semibold mt-2 md:mt-0"
								>
									<svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
										/>
									</svg>
									{item.date}
								</div>
							</div>
							<p class="text-slate-600">{item.description}</p>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
