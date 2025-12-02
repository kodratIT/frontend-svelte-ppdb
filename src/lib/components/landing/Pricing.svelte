<script lang="ts">
	const plans = [
		{
			name: 'Starter',
			price: 'Rp 0',
			period: '/bulan',
			description: 'Untuk sekolah kecil atau masa percobaan.',
			features: [
				'Hingga 100 Pendaftar',
				'1 Admin Sekolah',
				'Formulir Standar',
				'Export Data Excel',
				'Email Support'
			],
			cta: 'Mulai Gratis',
			popular: false
		},
		{
			name: 'School',
			price: 'Rp 499.000',
			period: '/bulan',
			description: 'Solusi lengkap untuk sekolah menengah.',
			features: [
				'Unlimited Pendaftar',
				'5 Admin Sekolah',
				'Custom Formulir & Jalur',
				'Seleksi Otomatis',
				'Pembayaran Digital (QRIS/VA)',
				'WhatsApp Notification',
				'Prioritas Support'
			],
			cta: 'Pilih Paket',
			popular: true
		},
		{
			name: 'Foundation',
			price: 'Hubungi Kami',
			period: '',
			description: 'Untuk yayasan dengan banyak sekolah.',
			features: [
				'Multi-Sekolah / Cabang',
				'Unlimited Admin',
				'Dashboard Yayasan Terpusat',
				'Integrasi Dapodik',
				'Custom Domain',
				'SLA 99.9%',
				'Dedicated Account Manager'
			],
			cta: 'Hubungi Sales',
			popular: false
		}
	];
</script>

<section id="pricing" class="py-24 bg-white">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-16">
			<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Paket Harga</h2>
			<p class="text-lg text-slate-600 font-light">
				Pilih paket yang sesuai dengan kebutuhan sekolah atau yayasan Anda. Transparan, tanpa biaya tersembunyi.
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			{#each plans as plan}
				<div class="relative flex flex-col p-8 bg-white rounded-2xl border {plan.popular ? 'border-amber-500 shadow-xl shadow-amber-500/10' : 'border-slate-200 shadow-sm'} transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
					{#if plan.popular}
						<div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4">
							<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500 text-white shadow-md">
								Rekomendasi
							</span>
						</div>
					{/if}

					<div class="mb-6">
						<h3 class="text-xl font-bold text-slate-900">{plan.name}</h3>
						<p class="text-sm text-slate-500 mt-2">{plan.description}</p>
					</div>

					<div class="mb-6">
						<div class="flex items-baseline">
							<span class="text-4xl font-bold text-slate-900">{plan.price}</span>
							<span class="text-slate-500 ml-1">{plan.period}</span>
						</div>
					</div>

					<ul class="space-y-4 mb-8 flex-1">
						{#each plan.features as feature}
							<li class="flex items-start">
								<svg class="w-5 h-5 text-amber-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
								</svg>
								<span class="text-slate-600 text-sm">{feature}</span>
							</li>
						{/each}
					</ul>

					<a
						href="/auth/register"
						class="w-full block text-center py-3 px-6 rounded-lg font-bold transition-colors {plan.popular ? 'bg-amber-500 hover:bg-amber-600 text-slate-900' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}"
					>
						{plan.cta}
					</a>
				</div>
			{/each}
		</div>
	</div>
</section>
