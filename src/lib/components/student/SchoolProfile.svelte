<script lang="ts">
	import { studentLandingContent } from '$lib/config/studentLanding';

	const profile = studentLandingContent.schoolProfile;
</script>

<section id="profile" class="py-20 bg-slate-50">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="text-center max-w-2xl mx-auto mb-12">
			<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Profil Sekolah</h2>
			<p class="text-lg text-slate-600">
				SMAN 01 Z - Sekolah berkualitas dengan akreditasi A dan fasilitas lengkap
			</p>
		</div>

		<!-- Stats Grid -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
			<div class="bg-white p-6 rounded-xl border-2 border-slate-200 text-center hover:border-amber-500 transition-colors">
				<div class="text-5xl font-bold text-amber-500 mb-2">{profile.accreditation}</div>
				<p class="text-slate-600 font-semibold">Akreditasi</p>
			</div>
			<div class="bg-white p-6 rounded-xl border-2 border-slate-200 text-center hover:border-amber-500 transition-colors">
				<div class="text-5xl font-bold text-slate-900 mb-2">{profile.estYear}</div>
				<p class="text-slate-600 font-semibold">Tahun Berdiri</p>
			</div>
			<div class="bg-white p-6 rounded-xl border-2 border-slate-200 text-center hover:border-amber-500 transition-colors">
				<div class="text-5xl font-bold text-slate-900 mb-2">{profile.teachers.total}</div>
				<p class="text-slate-600 font-semibold">Tenaga Pendidik</p>
			</div>
		</div>

		<!-- Facilities -->
		<div class="mb-12">
			<h3 class="text-2xl font-bold text-slate-900 mb-8 text-center">Fasilitas</h3>
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				{#each profile.facilities as facility}
					<div class="bg-white p-6 rounded-xl border-2 border-slate-200 hover:border-amber-500 hover:shadow-md transition-all text-center group">
						<div class="w-14 h-14 mx-auto bg-slate-100 text-slate-700 rounded-lg flex items-center justify-center mb-4 group-hover:bg-slate-900 group-hover:text-amber-400 transition-colors">
							{@html facility.icon}
						</div>
						<h4 class="font-bold text-slate-900 mb-2 text-sm">{facility.name}</h4>
						<p class="text-xs text-slate-600 leading-relaxed">{facility.detail}</p>
					</div>
				{/each}
			</div>
		</div>

		<!-- Achievements -->
		<div class="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-8 md:p-10 text-white mb-8">
			<h3 class="text-2xl font-bold mb-8 text-center text-amber-400">Prestasi Terkini</h3>
			<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
				{#each profile.achievements as achievement, index}
					<div class="flex items-start gap-4">
						<div class="w-10 h-10 bg-amber-500 text-slate-900 rounded-lg flex items-center justify-center font-bold text-lg flex-shrink-0">
							{index + 1}
						</div>
						<p class="text-white text-sm leading-relaxed pt-2">{achievement}</p>
					</div>
				{/each}
			</div>
		</div>

		<!-- Teachers -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
			<div class="bg-white p-6 rounded-xl border-2 border-slate-200 text-center hover:border-amber-500 transition-colors">
				<p class="text-3xl font-bold text-amber-500 mb-2">{profile.teachers.s1}</p>
				<p class="text-sm text-slate-600 font-semibold">Berkualifikasi Minimal S1</p>
			</div>
			<div class="bg-white p-6 rounded-xl border-2 border-slate-200 text-center hover:border-amber-500 transition-colors">
				<p class="text-3xl font-bold text-slate-900 mb-2">{profile.teachers.s2}</p>
				<p class="text-sm text-slate-600 font-semibold">Berkualifikasi S2</p>
			</div>
		</div>
	</div>
</section>
