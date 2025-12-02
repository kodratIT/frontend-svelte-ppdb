<script lang="ts">
	const steps = [
		{
			number: '01',
			title: 'Buat Akun',
			description: 'Daftar akun orang tua menggunakan email dan nomor HP yang aktif.'
		},
		{
			number: '02',
			title: 'Pilih Sekolah',
			description: 'Cari sekolah tujuan dan pilih jalur pendaftaran yang sesuai (Zonasi/Prestasi).'
		},
		{
			number: '03',
			title: 'Lengkapi Data',
			description: 'Isi formulir data diri siswa dan unggah dokumen persyaratan yang dibutuhkan.'
		},
		{
			number: '04',
			title: 'Proses Seleksi',
			description: 'Pantau status verifikasi dokumen dan peringkat seleksi secara real-time.'
		},
		{
			number: '05',
			title: 'Daftar Ulang',
			description: 'Lakukan pembayaran dan konfirmasi daftar ulang jika dinyatakan diterima.'
		}
	];
</script>

<section id="flow" class="py-24 bg-slate-50">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-20">
			<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Alur Pendaftaran</h2>
			<p class="text-lg text-slate-600 font-light">
				Proses pendaftaran yang terstruktur, transparan, dan mudah diikuti oleh calon siswa maupun orang tua.
			</p>
		</div>

		<div class="relative">
			<!-- Connecting Line (Desktop) -->
			<div class="hidden lg:block absolute top-8 left-0 w-full h-0.5 bg-slate-200 z-0"></div>

			<div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
				{#each steps as step}
					<div class="bg-white p-6 rounded-lg border border-slate-200 shadow-sm text-center group hover:-translate-y-1 transition-transform duration-300 relative">
						<div class="w-16 h-16 mx-auto bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xl mb-6 shadow-lg shadow-slate-900/20 group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors duration-300 border-4 border-white">
							{step.number}
						</div>
						<h3 class="text-lg font-bold text-slate-900 mb-3">{step.title}</h3>
						<p class="text-sm text-slate-600 leading-relaxed">
							{step.description}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
