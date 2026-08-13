const showProgress = ()=> {
	const progress = document.querySelector('.promo__progress_current')
	const progressText = document.querySelector('.promo__progress__text')

	if (!progress || !progressText) return

	const userProgress = 75

	if (userProgress < 0) {
		progress.style.width = 0 + '%'
		progressText.textContent = '0 + '%''
	}

	else if(userProgress > 100) {
		progress.style.width = 100 + '%'
		progressText.textContent = 100 + '%'
	}

	else {
		progress.style.width = userProgress + '%'
		progressText.textContent = userProgress + '%'
	}
}

export { showProgress }