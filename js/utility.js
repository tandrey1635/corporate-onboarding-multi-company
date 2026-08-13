const initSelectors = (appSelector, faviconSelector, checkboxSelector)=> {
	const app = document.querySelector(appSelector)
	const favicon = document.querySelector(faviconSelector)
	const checkbox = document.querySelector(checkboxSelector)

	return { app, favicon, checkbox }
}


const dataIndex = async (path, data)=> {
	const response = await fetch(`${path}/${data}.json`)
	return response.json()
}


const getData = (checkbox, dataAvexima, dataGrandCapital)=> {
    const result = checkbox.checked ? dataAvexima : dataGrandCapital
	return result
}


const changeFavicon = (checkbox, favicon, path)=> {
	return checkbox.checked ? favicon.href = `${path}/avexima-favicon.svg` : favicon.href = `${path}/gc-favicon.svg`
}


const escapeHtml = (str) => {
    if (typeof str !== 'string') return str
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
		.replace(/«/g, "&laquo;")
		.replace(/»/g, "&raquo;")
		.replace(/©/g, "&copy;")
		.replace(/®/g, "&reg;")
}


const checkWrapper = ()=> {
	const wrapper = document.querySelector('.wrapper')
	if (wrapper) {
		wrapper.remove()
	}
}


const initialLocalStorage = (checkbox, key, value) => {
    if (localStorage.getItem(key) === value) {
        checkbox.checked = true
    }

    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            localStorage.setItem(key, value)
        } else {
            localStorage.removeItem(key)
        }
    })

	return checkbox.checked
}

export { initSelectors, dataIndex, getData, checkWrapper, initialLocalStorage, changeFavicon, escapeHtml }