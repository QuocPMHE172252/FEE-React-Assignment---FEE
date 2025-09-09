(function () {
	async function includeAll() {
		const nodes = document.querySelectorAll('[data-include]');
		for (const el of nodes) {
			const url = el.getAttribute('data-include');
			try {
				const res = await fetch(url);
				const html = await res.text();
				el.outerHTML = html; // replace holder with fetched markup
			} catch (err) {
				console.error('Include failed for', url, err);
			}
		}
	}
	document.addEventListener('DOMContentLoaded', includeAll);
})(); 