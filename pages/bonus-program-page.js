import { handleBurgerMenuNavigation } from "../components/burger-menu-scroll-link.js"
import { showProgress } from "../js/progress.js"
import { showCounterHistory } from "../js/counter-history.js"
import { showAllAccordeon } from "../js/accordeon.js"
import { header } from "../components/header.js"
import { footer } from "../components/footer.js"

import { initSelectors, dataIndex, getData, changeFavicon, checkWrapper, initialLocalStorage, escapeHtml } from "../js/utility.js"


const initApp = async ()=> {
	const { app, favicon, checkbox } = initSelectors('body', '[rel="shortcut icon"]', '.default__languages')
	initialLocalStorage(checkbox, 'theme', 'avexima')

	const dataGrandCapital = await dataIndex('../data', 'bonus-program-page-grand-capital')
	const dataAvexima = await dataIndex('../data', 'bonus-program-page-avexima')

	const render = ()=> {
		const data = getData(checkbox, dataAvexima, dataGrandCapital)
		changeFavicon(checkbox, favicon, '../icons')
		checkWrapper()

		app.insertAdjacentHTML('beforeend', `
			<div class="wrapper ${checkbox.checked ? "wrapper_avexima" : "wrapper_gc"}">
				${header(data, checkbox)}
				<main class="main">
					<section class="promo">
						<div class="container">
							<h1 class="title title_main title_main_bonus-program">${data.promo.title}</h1>
							<p class="text">${data.promo.text}</p>
							<div class="promo__wrapper">
								<div class="promo__item ${checkbox.checked ? "promo__item_avexima" : "promo__item_gc"}">
									<div class="promo__left">
										<div class="promo__left__top">
											<div class="promo__img">
												<img src="${data.promo.img}" alt="${data.promo.alt}">
											</div>

											<div class="promo__info">
												<h2 class="promo__subheader">${data.promo.name}</h2>
												<p class="promo__badge">${data.promo.badge}</p>
											</div>
										</div>

										<div class="promo__left__bottom">
											<div class="promo__left__bottom__top">
												<p class="promo__text">${data.promo.balance}</p>
												<p class="promo__text promo__text_big">${data.promo.point}</p>
											</div>

											<div class="promo__left__bottom__bottom">
												<div class="promo__progress ${checkbox.checked ? "promo__progress_avexima" : "promo__progress_gc"}">
													<div class="promo__progress promo__progress_current ${checkbox.checked ? "promo__progress_current_avexima" : "promo__progress_current_gc"}"></div>
													<div class="promo__progress__text"></div>
												</div>

												<p class="promo__text">${data.promo.nextLvlText} <span></span>${data.promo.nextLvl}</p>
											</div>
										</div>
									</div>

									<div class="promo__right">
										<div class="promo__block__history">
											<h2 class="promo__header">${data.promo.subheader}</h2>
											<a href="#" class="btn btn_promo ${checkbox.checked ? "btn_avexima" : "btn_gc"}">${data.promo.btn}</a>
										</div>
										<ul class="promo__menu">
											${data.promo.menu.map((list, i)=>{
												let gratitude = i === 0 || i === 4
												let auto = i === 1 || i === 5
												let news = i === 2 || i === 6
												let learning = i === 3 || i === 7

												return (
													`<li class="promo__list
														${checkbox.checked
															? `promo__list_avexima ${
																gratitude
																	? ' promo__list_avexima_gratitude'
																	: auto
																		? ' promo__list_avexima_auto'
																		: news
																			? ' promo__list_avexima_news'
																			: learning
																				? ' promo__list_avexima_learning'
																				: ''}`
															: `promo__list_gc ${
																gratitude
																	? ' promo__list_gc_gratitude'
																	: auto
																		? ' promo__list_gc_auto'
																		: news
																			? ' promo__list_gc_news'
																			: learning
																				? ' promo__list_gc_learning'
																				: ''}`
														}">
															${list.text}
															<span>${list.points}</span>
													</li>`
												)
											}).join('')}
										</ul>
									</div>
								</div>
							</div>
						</div>
					</section>

					<section id="types" class="types">
						<div class="container">
							<h2 class="title">${data.types.title}</h2>
							<div class="types__wrapper">
							${data.types.items.map(item=>{
								return (
									`<div class="types__item ${checkbox.checked ? "types__item_avexima" : "types__item_gc"}">
										<div class="types__img">
											<img src="${item.img}" alt="${item.alt}">
										</div>

										<div class="types__descriptions">
											<h3 class="types__header">${escapeHtml(item.title)}</h3>
											${item.text.map((text, i) =>{
												const first = i === 0
												const second = i === 1
												const third = i === 2

												return !text.bold
													? `<p class="types__text">${escapeHtml(text.text[0])}</p>`
													: first
														? `<p class="types__text">${escapeHtml(text.text[0])} <span>${escapeHtml(text.bold[0])}</span> ${escapeHtml(text.text[1])} <span>${escapeHtml(text.bold[1])}</span> ${escapeHtml(text.text[2])}</p>`
													: second
														? `<p class="types__text">${escapeHtml(text.text[0])} <span>${escapeHtml(text.bold[0])}</span> ${escapeHtml(text.text[1])}</p>`
													: third
														? `<p class="types__text"><span>${escapeHtml(text.bold[0])}</span> ${escapeHtml(text.text[0])}</p>`
														: ''
											}).join('')}
										</div>
									</div>`
								)
							}).join('')}
							</div>
						</div>
					</section>

					<section id="earn" class="earn">
						<div class="container">
							<h2 class="title">${data.earn.title}</h2>
							<div class="earn__wrapper">
								${data.earn.accordeonItems.map((accordeon, i)=>{
									const first = i === 0
									const second = i === 1
									const third = i === 2
									const four = i === 3
									const five = i === 4
									const six = i === 5
									const last = i === data.earn.accordeonItems.length - 1

									return (
										`<div class="earn__item ${checkbox.checked ? "earn__item_avexima" : "earn__item_gc"}">
											<div class="earn__top">
												<div class="earn__img">
													<img src="${accordeon.img}" alt="${accordeon.alt}">
												</div>

												<div class="earn__description">
													<h2 class="earn__header">${accordeon.title}</h2>
													<div class="earn__points">${accordeon.points}</div>
													<div class="earn__btn ${checkbox.checked ? "earn__btn_avexima" : "earn__btn_gc"}"></div>
												</div>
											</div>

											<div class="earn__bottom ${checkbox.checked ? "earn__bottom_avexima" : "earn__bottom_gc"}">
												${accordeon.accordeonDescription.map((description)=>{
													return (
														first ?
															`<p class="earn__text">${escapeHtml(description.text[0])} <span class="${checkbox.checked ? "avexima" : "gc"}">${escapeHtml(description.span)}</span> ${escapeHtml(description.text[1])}</p>
															<p class="earn__text">${escapeHtml(description.text[2])}</p>
														` :
														second ?
															`<p class="earn__text">${escapeHtml(description.text[0])}</p>
															<ul class="earn__menu">
																${description.menu.map((list, i)=>{
																	return (
																		`<li class="earn__list earn__list_auto">${escapeHtml(list)} <span class="${checkbox.checked ? "avexima" : "gc"}">${i === 0 ? escapeHtml(description.span[0]) : escapeHtml(description.span[1])}</span></li>`
																	)
																}).join('')}
															</ul>` :
														third ?
															`<p class="earn__text">${escapeHtml(description.text[0])}</p>
															<p class="earn__text"><span class="${checkbox.checked ? "avexima" : "gc"}">${escapeHtml(description.span[0])}</span></p>
															<p class="earn__text">${escapeHtml(description.text[1])}</p>
															<ul class="earn__menu">
																${description.menu.map((list)=>{
																	return (
																		`<li class="earn__list">${escapeHtml(list)}</li>`
																	)
																}).join('')}
															</ul>
															<div class="earn__block__text ${checkbox.checked ? "earn__block__text_avexima" : "earn__block__text_gc"}">${escapeHtml(description.blockText)} <span>${escapeHtml(description.span[2])}</span> <a href="${checkbox.checked ? "mailto:info@avexima.ru" : "mailto:info@gc.ru"}">${escapeHtml(description.link)}</a></div>
															<p class="earn__text">${escapeHtml(description.text[2])} <span class="${checkbox.checked ? "avexima" : "gc"}">${escapeHtml(description.span[1])}</span></p>
															` :
														four ?
															`<p class="earn__text">${escapeHtml(description.text[0])}</p>
															<p class="earn__text"><span class="${checkbox.checked ? "avexima" : "gc"}">${escapeHtml(description.span[0])}</span></p>
															<p class="earn__text">${escapeHtml(description.text[1])}</p>
															<div class="earn__block__text ${checkbox.checked ? "earn__block__text_avexima" : "earn__block__text_gc"}">${escapeHtml(description.blockText)} <a href="${checkbox.checked ? "mailto:info@avexima.ru" : "mailto:info@gc.ru"}">${escapeHtml(description.link)}</a></div>
															<p class="earn__text">${escapeHtml(description.text[2])} <span class="${checkbox.checked ? "avexima" : "gc"}">${escapeHtml(description.span[1])}</span> ${escapeHtml(description.text[3])}</p>
															` :
														five ?
															`<p class="earn__text">${escapeHtml(description.text[0])}</p>
															<p class="earn__text">${escapeHtml(description.text[1])}</p>
															<p class="earn__text">${escapeHtml(description.text[2])}
															<p class="earn__text">${escapeHtml(description.text[3])} <span class="${checkbox.checked ? "avexima" : "gc"}">${escapeHtml(description.span)}</span> ${escapeHtml(description.text[4])}</p>
														` :
														six ?
															`<p class="earn__text">${escapeHtml(description.text[0])}</p>
															<p class="earn__text">${escapeHtml(description.text[1])} <span class="${checkbox.checked ? "avexima" : "gc"}">${escapeHtml(description.span)}</span></p>
															<p class="earn__text">${escapeHtml(description.text[2])}</p>
															` :
														last ?
															`<p class="earn__text">${escapeHtml(description.text[0])}</p>
															<p class="earn__text">${escapeHtml(description.text[1])} <span class="${checkbox.checked ? "avexima" : "gc"}">${escapeHtml(description.span)}</span> ${escapeHtml(description.text[2])}</p>
														` : ''
													)
												}).join('')}
											</div>
										</div>`
									)
								}).join('')}
							</div>
						</div>
					</section>

					<section id="say" class="say">
						<div class="container">
							<h2 class="title">${data.say.title}</h2>
							<p class="text">${escapeHtml(data.say.text)}</p>
							<div class="say__wrapper">
								${data.say.items.map(item=>{
									return (
										`<div class="say__item ${checkbox.checked ? "say__item_avexima" : "say__item_gc"} ${item.img && item.big
											? "say__item_img say__item_img_big"
											: item.img ? "say__item_img" : ''}">
											${item.img ? `<img src="${item.img}" alt="${item.alt}">` : ''}

											${item.title ? `<h3 class="say__header">${item.title}</h3>` : ''}

											${item.text ? `<p class="say__text">${escapeHtml(item.text)}</p>` : ''}
										</div>`
									)
								}).join('')}
							</div>
						</div>
					</section>

					<section id="spend" class="spend">
						<div class="container">
							<h2 class="title">${data.spend.title}</h2>
							<div class="spend__wrapper">
								<div class="spend__item ${checkbox.checked ? "spend__item_avexima" : "spend__item_gc"}">
									<div class="spend__left">
										<h3 class="spend__header">${data.spend.header}</h3>
										<p class="spend__text">${data.spend.text}</p>

										<a href="#" class="btn btn_spend ${checkbox.checked ? "btn_avexima" : "btn_gc"}">${data.spend.btn}</a>
									</div>

									<div class="spend__right">
										<img src="${data.spend.img}" alt="${data.spend.alt}">
									</div>
								</div>
							</div>
						</div>
					</section>
				</main>
				${footer(data, checkbox)}
			</div>
		`)

		handleBurgerMenuNavigation()
		initialLocalStorage(checkbox, 'theme', 'avexima')
		showProgress()
		showCounterHistory()
		showAllAccordeon('.earn__wrapper', '.earn__item')
	}

	render()
	checkbox.addEventListener('change', render)
}


initApp()