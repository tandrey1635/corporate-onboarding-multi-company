import { handleBurgerMenuNavigation } from "../components/burger-menu-scroll-link.js"
import { showAllAccordeon } from "../js/accordeon.js"
import { showModal } from "../js/modal.js"
import { header } from "../components/header.js"
import { corporate } from "../components/corporate.js"
import { footer } from "../components/footer.js"

import { initSelectors, dataIndex, getData, changeFavicon, checkWrapper, initialLocalStorage, escapeHtml } from "../js/utility.js"


const initApp = async ()=> {
	const { app, favicon, checkbox } = initSelectors('body', '[rel="shortcut icon"]', '.default__languages')
	initialLocalStorage(checkbox, 'theme', 'avexima')

	const dataGrandCapital = await dataIndex('data', 'grand-capital')
	const dataAvexima = await dataIndex('data', 'avexima')

	const render = ()=> {
		const data = getData(checkbox, dataAvexima, dataGrandCapital)
		changeFavicon(checkbox, favicon, 'icons')
		checkWrapper()

		app.insertAdjacentHTML('beforeend', `
			<div class="wrapper ${checkbox.checked ? "wrapper_avexima" : "wrapper_gc"}">
				${header(data, checkbox)}
				<main class="main">
					<section class="welcome ${checkbox.checked ?  "welcome_avexima" : "welcome_gc"}">
						<div class="container container_main">
							<div class="welcome__wrapper">
								<h1 class="title title_main">${data.welcome.title}</h1>
								<h2 class="title title_main title_welcome">${data.welcome.subtitle}</h2>
								<p class="welcome__text">${data.welcome.text}</p>
							</div>
						</div>
					</section>

					<section class="about">
						<div class="container">
						<h2 class="title">${data.about.title}</h2>
							<div class="about__wrapper">
								${data.about.items.map(item=>{
									return (
										`<div class="about__item ${checkbox.checked ?  "about__item_avexima" : "about__item_gc"}">
											${item.img ? `<img src="${item.img}" alt="${item.alt}">` : ''}
											${item.text ? `<p class="about__text">${item.bold ? `<span>${escapeHtml(item.bold)}</span>` : '' } ${item.text}</p>` : ''}
										</div>`
									)
								}).join('')}
							</div>
						</div>
					</section>

					<section id="department" class="department">
						<div class="container">
							<h2 class="title">${data.department.title}</h2>
							<h3 class="title title_department">${data.department.subtitle}</h3>
							<div class="department__wrapper">
								${data.department.items.map(item=>{
									return (
										`<div class="department__item">
											<div class="department__img">
												<img src="${item.img}" alt="${item.alt}">
											</div>

											<div class="department__description">
												<h3 class="department__name">${item.name}
													${item.badge ? `<span>${item.badge}</span>` : ''}
												</h3>
												<p class="department__text">${item.text}</p>
											</div>
										</div>`
									)
								}).join('')}
							</div>
						</div>
					</section>

					<section class="steps">
						<div class="container">
							<h2 class="title">${data.steps.title}</h2>
							<div class="steps__wrapper">
								<div class="steps__item ${checkbox.checked ? "steps__item_avexima" : "steps__item_gc"}">
									${data.steps.items.map(item=>{
										return (
											`<p class="steps__text">${item.bold ? `<b>${item.bold}</b>` : ''} ${escapeHtml(item.text)}</p>`
										)
									}).join('')}
								</div>

								<div class="steps__info">${data.steps.info}</div>
							</div>
						</div>
					</section>

					<section class="programs">
						<div class="container">
							<h2 class="title">${data.programs.title}</h2>
							<div class="programs__wrapper">
								${data.programs.items.map(item=>{
									return (
										`<div class="programs__item">
											<div class="programs__img">
												<img src="${item.img}" alt="${item.alt}">
											</div>
											<p class="programs__text">${item.text}</p>
										</div>`
									)
								}).join('')}
							</div>
						</div>
					</section>

					<section id="contacts" class="contacts">
						<div class="container">
							<h2 class="title">${data.contacts.title}</h2>
							<div class="accordeon__wrapper contacts__wrapper">
								${data.contacts.accordeonItem.map(accordeon=>{
									return (
										`<div class="accordeon">
											<div class="accordeon__item ${checkbox.checked ? "accordeon__item_avexima": "accordeon__item_gc"}">
												<h2 class="accordeon__header">${accordeon.title}</h2>
											</div>

											<div class="accordeon__description">
												${accordeon.accordeonDescription.map(description=>{
													return (
														`<div class="accordeon__description__item ${checkbox.checked ? "accordeon__description__item_avexima": "accordeon__description__item_gc"}">
															<div class="accordeon__description__img">
																<img src="${description.img}" alt="${description.alt}">
															</div>

															<div class="accordeon__description__info">
																<h3 class="accordeon__description__header">${description.header}</h3>
																<p class="accordeon__description__text">${description.text}</p>
															</div>
														</div>`
													)
												}).join('')}
											</div>
										</div>`
									)
								}).join('')}
							</div>

							<div class="contacts__additional__info">${data.contacts.info}</div>
						</div>
					</section>

					<section class="map">
						<div class="container container_map">
							<h2 class="title">${data.map.title}</h2>
							<div class="map__wrapper">
								<img src="${data.map.img}" alt="${data.map.alt}">
							</div>

							<div class="map__block__btn">
								<a href="#" class="btn btn_map ${checkbox.checked ? "btn_avexima" : "btn_gc"}">${data.map.btn}</a>
							</div>

							<div class="container">
								<div class="map__info">
									<h2 class="title">${data.map.subtitle}</h2>

									<div class="map__info__wrapper">
										${data.map.infoItems.map(infoItem=>{
											return (
												`<div class="map__info__item ${checkbox.checked ? "map__info__item_avexima" : "map__info__item_gc"}">
													<img src="${infoItem.img}" alt="${infoItem.alt}">
												</div>`
											)
										}).join('')}
									</div>

									<div class="map__info__wrapper map__info__wrapper_big">
										${data.map.items.map(item=>{
											return (
												`<div class="map__item ${checkbox.checked ? "map__item_avexima" : "map__item_gc"}">
													<p class="map__text"><b>${item.bold}</b> ${item.text}</p>
												</div>`
											)
										}).join('')}
									</div>
								</div>
							</div>
						</div>
					</section>

					<section id="organisations" class="organisations">
						<div class="container">
							<h2 class="title">${data.organisations.title}</h2>
							<div class="accordeon__wrapper organisations__wrapper">
								${data.organisations.accordeonItems.map(accordeon=>{
									return (
										`<div class="accordeon organisations__accordeon">
											<div class="accordeon__item organisations__accordeon__item ${checkbox.checked ? "organisations__accordeon__item_avexima" : "organisations__accordeon__item_gc"}">
												${accordeon.img ? `<img src="${accordeon.img}" alt="${accordeon.alt}">` : `<h3 class="accordeon__header organisations__accordeon__header">${accordeon.header}</h3>`}

											</div>

											<div class="accordeon__description organisations__accordeon__description">
												${accordeon.accordeonDescription.map(description=>{
													return (
														`<h3 class="organisations__title ${checkbox.checked ? "organisations__title_avexima" : "organisations__title_gc"}">${description.title}</h3>
														<ul class="organisations__menu">
															${description.menu.map(list=>{
																return (
																	`<li class="organisations__list">${escapeHtml(list)}</li>`
																)
															}).join('')}
														</ul>`
													)
												}).join('')}
											</div>
										</div>`
									)
								}).join('')}
							</div>
						</div>
					</section>

					<section class="dress__code">
						<div class="container">
							<h2 class="title">${data.dresscode.title}</h2>
							<div class="accordeon__wrapper dress__code__wrapper">
								${data.dresscode.accordeonItems.map(accordeon=> {
									return (
										`<div class="accordeon accordeon_dress__code">
											<div class="accordeon__item accordeon__item_dress__code ${checkbox.checked ? "accordeon__item_dress__code_avexima": "accordeon__item_dress__code_gc"}">
												<h2 class="accordeon__header accordeon__header_dress__code">${accordeon.title}
													<span class="accordeon__header__span">${accordeon.text}</span>
												</h2>
											</div>

											<div class="accordeon__description accordeon__description_dress__code">
												${accordeon.accordeonDescription.map(description=>{
													return (
														`<div class="accordeon__description__item accordeon__description__item_dress__code">
															<img src="${description.img}" alt="${description.alt}">
														</div>`
													)
												}).join('')}
											</div>
										</div>`
									)
								}).join('')}
							</div>

							<div class="dress__code__info">
								<p class="dress__code__text">
									<b>${data.dresscode.info.bold}</b> ${data.dresscode.info.text}
								</p>
							</div>
						</div>
					</section>

					<section id="rules" class="rules">
						<div class="container">
							<h2 class="title">${data.rules.title}</h2>
							<div class="rules__wrapper">
								${data.rules.items.map(item=> {
									return (
										`<div class="rules__item ${checkbox.checked ? "rules__item_avexima": "rules__item_gc"}">
											<div class="rules__info">
												<h3 class="rules__title">${item.title}</h3>
												<p class="rules__text">${escapeHtml(item.text)}</p>
												${item.btn
													?
													`<div class="rules__block__btn">
														<a href="#" class="btn btn_rules ${checkbox.checked ? "btn_avexima": "btn_gc"}">${item.btn.link}</a>
													</div>`
													: ''
												}
											</div>

											<div class="rules__img">
												<img src="${item.img}" alt="${item.alt}">
											</div>
										</div>`
									)
								}).join('')}
							</div>

							<div class="rules__modal">
								<div class="rules__modal__close ${checkbox.checked ? "rules__modal__close_avexima": "rules__modal__close_gc"}"></div>
								<h2 class="rules__modal__title">${data.rules.modal.title}</h2>
								<h3 class="rules__modal__subtitle">${data.rules.modal.subtitle}</h3>
								<div class="rules__modal__wrapper">
									${data.rules.modal.items.map(item=>{
										return (
											`<div class="rules__modal__item">
												<h4 class="rules__modal__menu__title">${item.title}</h4>
												<ul class="rules__modal__menu">
												${item.menu.map(list=>{
													return (
														`<li class="rules__modal__list">${escapeHtml(list)}</li>`
													)
												}).join('')}
												</ul>
											</div>`
										)
									}).join('')}
								</div>
							</div>
						</div>
					</section>

					<section id="work" class="work">
						<div class="container">
							<h2 class="title">${data.work.title}</h2>
							<div class="work__wrapper">
								${data.work.items.map(item=>{
									if (item.empty) {
										return (
											`<div class="work__item work__item_empty ${checkbox.checked ? "work__item_empty_avexima": "work__item_empty_gc"}"></div>`
										)
									}

									else {
										return (
											`<div class="work__item ${checkbox.checked ? "work__item_avexima" : "work__item_gc"}">
												<div class="work__info">
													<h3 class="work__title">${item.title}</h3>
													<p class="work__text">${item.text}</p>
												</div>

												<div class="work__img">
													<img src="${item.img}" alt="${item.alt}">
												</div>
											</div>`
										)
									}
								}).join('')}
							</div>
						</div>
					</section>

					<section class="salary">
						<div class="container">
							<h2 class="title">${data.salary.title}</h2>
							<div class="salary__wrapper">
							${data.salary.items.map(item=>{
								return (
									`<div class="salary__item ${checkbox.checked ? "salary__item_avexima" : "salary__item_gc"}">
										<p class="salary__text">
											<b>${item.bold}</b> ${item.text}
										</p>
									</div>`
								)
							}).join('')}
							</div>
						</div>
					</section>
					${corporate(data, checkbox)}
				</main>
				${footer(data, checkbox)}
			</div>
		`)

		handleBurgerMenuNavigation()
		initialLocalStorage(checkbox, 'theme', 'avexima')
		showAllAccordeon('.contacts__wrapper', '.accordeon__item')
		showAllAccordeon('.organisations__wrapper', '.accordeon__item')
		showAllAccordeon('.dress__code__wrapper', '.accordeon__item')
		showModal()
	}

	render()
	checkbox.addEventListener('change', render)
}

initApp()