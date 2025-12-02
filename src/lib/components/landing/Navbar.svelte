<script lang="ts">
	let isMenuOpen = false;

	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}
</script>

<nav class="fixed w-full z-50 bg-slate-900 border-b border-slate-800 shadow-lg">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex justify-between items-center h-20">
			<!-- Logo -->
			<div class="flex-shrink-0 flex items-center gap-3">
				<div class="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
					<svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
					</svg>
				</div>
				<div class="flex flex-col">
					<span class="font-bold text-xl text-white tracking-tight leading-none">PPDB <span class="text-amber-500">SaaS</span></span>
					<span class="text-xs text-slate-400 font-medium tracking-wider uppercase">Education Platform</span>
				</div>
			</div>

			<!-- Desktop Menu -->
			<div class="hidden md:flex items-center space-x-8">
				<a href="#features" class="text-slate-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wide">Fitur</a>
				<a href="#flow" class="text-slate-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wide">Alur</a>
				<!-- <a href="#pricing" class="text-slate-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wide">Harga</a> -->
				<a href="#contact" class="text-slate-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wide">Kontak</a>
			</div>

			<!-- Auth Buttons -->
			<div class="hidden md:flex items-center gap-4">
				<a href="/auth/login" class="text-white hover:text-amber-400 font-medium transition-colors px-4 py-2">Masuk</a>
				<a
					href="/auth/register"
					class="bg-amber-500 hover:bg-amber-600 text-slate-900 px-6 py-2.5 rounded-md font-bold transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 hover:-translate-y-0.5"
				>
					Daftar Sekarang
				</a>
			</div>

			<!-- Mobile Menu Button -->
			<div class="md:hidden flex items-center">
				<button
					onclick={toggleMenu}
					class="text-slate-300 hover:text-white focus:outline-none"
					aria-label="Toggle menu"
				>
					{#if isMenuOpen}
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
						</svg>
					{:else}
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
						</svg>
					{/if}
				</button>
			</div>
		</div>
	</div>

	<!-- Mobile Menu -->
	{#if isMenuOpen}
		<div class="md:hidden bg-slate-900 border-b border-slate-800">
			<div class="px-4 pt-2 pb-4 space-y-1">
				<a href="#features" class="block px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 font-medium rounded-md">Fitur</a>
				<a href="#flow" class="block px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 font-medium rounded-md">Alur</a>
				<!-- <a href="#pricing" class="block px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 font-medium rounded-md">Harga</a> -->
				<a href="#contact" class="block px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 font-medium rounded-md">Kontak</a>
				<div class="pt-4 flex flex-col gap-3 border-t border-slate-800 mt-2">
					<a href="/auth/login" class="block w-full text-center px-4 py-2 text-slate-300 border border-slate-700 rounded-lg font-medium hover:bg-slate-800 hover:text-white">Masuk</a>
					<a href="/auth/register" class="block w-full text-center px-4 py-2 bg-amber-500 text-slate-900 rounded-lg font-bold hover:bg-amber-600">Daftar Sekarang</a>
				</div>
			</div>
		</div>
	{/if}
</nav>
