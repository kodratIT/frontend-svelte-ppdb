<script lang="ts">
	const features = [
		{
			title: 'Multi-Tenant System',
			description: 'Satu platform terintegrasi untuk mengelola ratusan sekolah dengan database dan konfigurasi terpisah yang aman.',
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`
		},
		{
			title: 'Seleksi Otomatis',
			description: 'Sistem scoring cerdas untuk jalur Zonasi, Prestasi, dan Afirmasi yang berjalan real-time dan transparan.',
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
		},
		{
			title: 'Pembayaran Digital',
			description: 'Integrasi dengan berbagai metode pembayaran (VA, QRIS, E-Wallet) untuk kemudahan transaksi daftar ulang.',
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>`
		},
		{
			title: 'Single Sign-On',
			description: 'Satu akun untuk orang tua mendaftarkan anak ke berbagai jenjang sekolah tanpa perlu registrasi ulang.',
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11.536 11l-4.498 4.498a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 010 12.586V12V9.828a1 1 0 01.293-.707l2.293-2.293a1 1 0 01.707-.293h3.172a1 1 0 01.707.293l2.828 2.829 4.243-4.242A1 1 0 0115 7z"/></svg>`
		},
		{
			title: 'Real-time Dashboard',
			description: 'Pantau statistik pendaftaran, verifikasi, dan kuota secara langsung melalui dashboard interaktif.',
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`
		},
		{
			title: 'Keamanan Data',
			description: 'Enkripsi data end-to-end dan kepatuhan terhadap regulasi perlindungan data pribadi (UU PDP).',
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>`
		}
	];
</script>

<section id="features" class="py-24 bg-white">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-16">
			<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Fitur Unggulan</h2>
			<p class="text-lg text-slate-600 font-light">
				Dirancang khusus untuk memenuhi kebutuhan sekolah modern dalam mengelola penerimaan siswa baru yang efisien dan transparan.
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{#each features as feature}
				<div class="bg-white p-8 rounded-lg border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
					<div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-amber-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
					
					<div class="w-12 h-12 bg-slate-50 border border-slate-100 text-slate-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-slate-900 group-hover:text-amber-400 transition-colors duration-300">
						{@html feature.icon}
					</div>
					<h3 class="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">{feature.title}</h3>
					<p class="text-slate-600 leading-relaxed text-sm">
						{feature.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>
