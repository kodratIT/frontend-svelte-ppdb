<script lang="ts">
	import { studentLandingContent } from '$lib/config/studentLanding';

	const faq = studentLandingContent.faq;

	let openIndex: number | null = null;

	function toggleFAQ(index: number) {
		openIndex = openIndex === index ? null : index;
	}
</script>

<section id="faq" class="py-24 bg-white">
	<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-16">
			<h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
				Pertanyaan yang Sering Diajukan
			</h2>
			<p class="text-lg text-slate-600 font-light">
				Temukan jawaban untuk pertanyaan umum seputar pendaftaran PPDB online
			</p>
		</div>

		<div class="space-y-4">
			{#each faq as item, index}
				<div class="border border-slate-200 rounded-lg overflow-hidden bg-white">
					<button
						onclick={() => toggleFAQ(index)}
						class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-slate-50 transition-colors"
					>
						<span class="font-bold text-slate-900 pr-4">{item.question}</span>
						<svg
							class="w-5 h-5 text-slate-500 flex-shrink-0 transition-transform {openIndex === index
								? 'rotate-180'
								: ''}"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
						</svg>
					</button>
					{#if openIndex === index}
						<div class="px-6 pb-4 text-slate-600 border-t border-slate-100">
							<p class="pt-4">{item.answer}</p>
						</div>
					{/if}
				</div>
			{/each}
		</div>

		<div class="mt-12 text-center">
			<p class="text-slate-600 mb-4">Masih ada pertanyaan?</p>
			<a
				href="#contact"
				class="inline-flex items-center px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-colors"
			>
				<svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
					/>
				</svg>
				Hubungi Kami
			</a>
		</div>
	</div>
</section>
