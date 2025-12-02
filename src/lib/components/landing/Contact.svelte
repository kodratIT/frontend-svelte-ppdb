<script lang="ts">
	// Static contact form for now
</script>

<section id="contact" class="py-24 bg-slate-50">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
			<!-- Contact Info -->
			<div>
				<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">Hubungi Kami</h2>
				<p class="text-lg text-slate-600 font-light mb-8">
					Punya pertanyaan tentang PPDB <strong>SMAN 01 Z</strong>? <strong>Kodrat Pamungkas</strong> siap membantu Anda.
				</p>

				<div class="space-y-6">
					<div class="flex items-start">
						<div class="w-12 h-12 bg-white rounded-lg border border-slate-200 flex items-center justify-center flex-shrink-0 text-amber-500">
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
							</svg>
						</div>
						<div class="ml-4">
							<h3 class="text-lg font-bold text-slate-900">Alamat</h3>
							<p class="text-slate-600 mt-1">
								<span class="font-semibold">SMAN 01 Z</span><br>
								Jln Jambi Tempino km 27
							</p>
						</div>
					</div>

					<div class="flex items-start">
						<div class="w-12 h-12 bg-white rounded-lg border border-slate-200 flex items-center justify-center flex-shrink-0 text-amber-500">
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
							</svg>
						</div>
						<div class="ml-4">
							<h3 class="text-lg font-bold text-slate-900">Email</h3>
							<p class="text-slate-600 mt-1">kodratcoc@gmail.com</p>
						</div>
					</div>

					<div class="flex items-start">
						<div class="w-12 h-12 bg-white rounded-lg border border-slate-200 flex items-center justify-center flex-shrink-0 text-amber-500">
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
							</svg>
						</div>
						<div class="ml-4">
							<h3 class="text-lg font-bold text-slate-900">Kontak</h3>
							<p class="text-slate-600 mt-1">
								087869588263 (WA)<br>
								<span class="text-sm text-slate-500">Kodrat Pamungkas</span>
							</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Contact Form -->
			<div class="bg-white rounded-2xl p-8 border border-slate-200 shadow-lg">
				<form class="space-y-6">
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label for="name" class="block text-sm font-medium text-slate-700 mb-2">Nama Lengkap</label>
							<input type="text" id="name" class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors" placeholder="Kodrat Pamungkas">
						</div>
						<div>
							<label for="email" class="block text-sm font-medium text-slate-700 mb-2">Email</label>
							<input type="email" id="email" class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors" placeholder="kodratcoc@gmail.com">
						</div>
					</div>

					<div>
						<label for="school" class="block text-sm font-medium text-slate-700 mb-2">Nama Sekolah / Instansi</label>
						<input type="text" id="school" class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors" placeholder="SMAN 01 Z">
					</div>

					<div>
						<label for="message" class="block text-sm font-medium text-slate-700 mb-2">Pesan</label>
						<textarea id="message" rows="4" class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors" placeholder="Halo Kodrat, saya ingin bertanya tentang..."></textarea>
					</div>

					<button type="submit" class="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-colors shadow-lg shadow-slate-900/10">
						Kirim Pesan
					</button>
				</form>
			</div>
		</div>
	</div>
</section>
