import { escapeHtml } from "../js/utility.js"

const footer = (data, checkbox)=> {
	return (
		`<footer class="footer ${checkbox.checked ? "footer_avexima": "footer_gc"}">
			<div class="container">
				<div class="footer__wrapper">
					<div class="footer__logo">
						<img src="${data.footer.logo}" alt="${data.footer.alt}">
					</div>

					<p class="footer__text">${data.footer.text}</p>

					<div class="footer__block__links">
						<a href="#" class="footer__additional__link">${data.footer.policy}</a>
						<a href="#" class="footer__additional__link">${data.footer.personalData}</a>
					</div>

					<div class="footer__center">
						<ul class="footer__menu">
							${data.footer.items.map(item=>{
								return (
									`<li class="footer__list">
										<a href="${item.href}" class="footer__link">${item.link}</a>
									</li>`
								)
							}).join('')}
						</ul>
					</div>

					<p class="footer__text footer__text_right">${escapeHtml(data.footer.address)}</p>
				</div>
			</div>
		</footer>`
	)
}

export { footer }