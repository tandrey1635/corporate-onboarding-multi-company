const showAllAccordeon = (selectorWrapper, parentSelector) => {
    const accordeonWrapper = document.querySelector(selectorWrapper)
    if (!accordeonWrapper) return

    accordeonWrapper.addEventListener('click', (e) => {
        let accordeonItem, accordeonDescription

        if (selectorWrapper === '.earn__wrapper') {
            const btn = e.target.closest('.earn__btn')
            if (!btn) return

            accordeonItem = btn.closest(parentSelector)
            if (!accordeonItem) return

			btn.classList.toggle('accordeon-active-icon')
            accordeonDescription = accordeonItem.querySelector('.earn__bottom')
        } else {
            accordeonItem = e.target.closest(parentSelector)
            if (!accordeonItem) return

            accordeonDescription = accordeonItem.nextElementSibling
        }

        if (!accordeonDescription) return

        accordeonItem.classList.toggle('accordeon-active-icon')
        accordeonDescription.classList.toggle('accordeon-active')
    })
}

export { showAllAccordeon }