import { handleBurgerMenuNavigation } from "../components/burger-menu-scroll-link.js"
import { header } from "../components/header.js"
import { corporate } from "../components/corporate.js"
import { footer } from "../components/footer.js"

import { initSelectors, dataIndex, getData, changeFavicon, checkWrapper, initialLocalStorage, escapeHtml } from "../js/utility.js"


const initApp = async ()=> {
	const { app, favicon, checkbox } = initSelectors('body', '[rel="shortcut icon"]', '.default__languages')
	initialLocalStorage(checkbox, 'theme', 'avexima')

	const dataGrandCapital = await dataIndex('../data', 'educational-portal-grand-capital')
	const dataAvexima = await dataIndex('../data', 'educational-portal-avexima')

	const render = ()=> {
		const data = getData(checkbox, dataAvexima, dataGrandCapital)
		changeFavicon(checkbox, favicon, '../icons')
		checkWrapper()

		app.insertAdjacentHTML('beforeend', `
			<div class="wrapper ${checkbox.checked ? "wrapper_avexima" : "wrapper_gc"}">
				${header(data, checkbox)}
				<main class="main">
					<section class="start">
						<div class="container container_educational-portal">
							<div class="start__wrapper">
								<div class="start__left">
									<img src="${data.start.img}" alt="${data.start.alt}">
								</div>

								<div class="start__right">
									<p class="start__text">${data.start.title}</p>
									<p class="start__text">${data.start.text}</p>
									<p class="start__text">
										<i>${data.start.signature}</i>
									</p>

									<div class="start__block__btns">
										<a class="btn btn_start ${checkbox.checked ? "btn_avexima" : "btn_gc"}" href="#">${data.start.btnLearning}</a>
										<a class="btn btn_start ${checkbox.checked ? "btn_avexima" : "btn_gc"}" href="#">${data.start.btnTeams}</a>
									</div>
								</div>
							</div>
						</div>
					</section>

					<section id="instruction" class="portal">
						<div class="container container_educational-portal">
							<div class="portal__top ${checkbox.checked ? "portal__top_avexima" : "portal__top_gc"}">
								<div class="portal__wrapper">
									<div class="portal__left">
										<img src="${data.portal.img}" alt="${data.portal.alt}">
									</div>

									<div class="portal__center">
										<h1 class="portal__title ${checkbox.checked ? "portal__title_avexima" : "portal__title_gc"}">${data.portal.title}</h1>
									</div>

									<div class="portal__right ${checkbox.checked ? "portal__right_avexima" : "portal__right_gc"}"></div>
								</div>

								<div class="portal__block__btns">
									<a class="btn btn_instruction ${checkbox.checked ? "btn_avexima" : "btn_gc"}" href="#">${data.portal.btn}</a>
								</div>
							</div>

							<div class="portal__bottom">
								<div class="portal__wrapper portal__wrapper_bottom">
									${data.portal.items.map(item=>{
										return (
											`<div class="portal__item">
												<a class="btn btn_portal ${checkbox.checked ? "btn_avexima" : "btn_gc"}" href="#">${item.link}</a>
												<p class="portal__text">${escapeHtml(item.text)}</p>
											</div>`
										)
									}).join('')}
								</div>
							</div>
						</div>
					</section>

					<section id="teams" class="teams">
						<div class="container container_educational-portal">
							<div class="teams__top">
								<div class="teams__wrapper">
									${data.teams.itemsTop.map(item=> {
										return (
											`<div class="teams__items ${checkbox.checked ?  "teams__items_avexima" : "teams__items_gc"}">
												<div class="teams__img">
													<img src="${item.img}" alt="${item.alt}">
												</div>

												<div class="teams__descriptions">
													<p class="teams__text">
														${item.text}
													</p>
												</div>
											</div>`
										)
									}).join('')}
								</div>
							</div>

							<div class="teams__bottom">
								<h2 class="title">${data.teams.title}</h2>
								<div class="teams__wrapper teams__wrapper_bottom">
									${data.teams.itemsBottom.map(item=> {
										return (
											`<div class="cards__item ${checkbox.checked ?  "cards__item_avexima" : "cards__item_gc"}">
												<div class="cards__top">
													<h3 class="cards__title">${item.title}</h3>
													<p class="cards__text">${item.text}</p>
												</div>

												<div class="cards__center">
													<div class="cards__description">
														<ul class="cards__menu">
															${item.menu.map(list=>{
																return (
																	`<li class="cards__list ${checkbox.checked ?  "cards__list_avexima" : "cards__list_gc"}">${list}</li>`
																)
															}).join('')}
														</ul>
													</div>
												</div>

												<div class="cards__bottom">
													${item.tel && item.telHref ? `
														<a href="${item.telHref}">${item.tel}</a>` : ''
													}
													<a href="${item.emailHref}">${item.email}</a>
												</div>
											</div>`
										)
									}).join('')}
								</div>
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
	}

	render()
	checkbox.addEventListener('change', render)
}


initApp()