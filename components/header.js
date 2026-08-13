const header = (data, checkbox)=> {

	return (
		`<header class="header ${checkbox.checked ? "header_avexima" : "header_gc"}">
			<div class="container">
				<div class="header__main__wrapper">
					<div class="header__left">
						<a href="${data.header.link}" class="header__logo">
							<img class="header__img" src="${data.header.logo}" alt="${data.header.alt}">
						</a>
					</div>

					<div class="header__wrapper ${checkbox.checked ? "header__wrapper_avexima" : "header__wrapper_gc"}">
						<nav class="header__nav">
							<ul class="header__menu">
								${data.header.items.map(item=>{
									return (
										`<li class="header__list">
											<a href="${item.href}" class="header__link ${checkbox.checked ? "header__link_avexima" : "header__link_gc"}">${item.link}</a>
										</li>`
									)
								}).join('')}
							</ul>
						</nav>
					</div>

					<div class="burger__menu">
						${Array(3).fill(`<span class="burger__menu__line ${checkbox.checked ? "burger__menu__line_avexima" : "burger__menu__line_gc"}"></span>`).join('')}
					</div>
				</div>
			</div>
		</header>`
	)
}

export { header }