const showCounterHistory = ()=> {
	const btn = document.querySelector('.btn_promo')
	const listItem = document.querySelectorAll('.promo__list')
	if (!btn) return

	let showItems = 4

	Array.from(listItem).slice(0, showItems).forEach(item=> {
		item.classList.add('show-counter-history')
	})

	btn.addEventListener('click', (e)=> {
		e.preventDefault()

		listItem.forEach(item=> {
			item.classList.add('show-counter-history')
		})
	})
}

export { showCounterHistory }