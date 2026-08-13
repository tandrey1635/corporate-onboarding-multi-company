const corporate = (data, checkbox)=> {
	return (
		`<section id="corporate" class="corporate">
			<div class="container">
				<h2 class="title">${data.corporate.title}</h2>
				<div class="corporate__wrapper">
					${data.corporate.items.map(item=>{
						return (
							`<div class="corporate__item ${checkbox.checked ? "corporate__item_avexima" : "corporate__item_gc"}">
								<div class="corporate__img">
									<img src="${item.img}" alt="${item.alt}">
								</div>

								<a href="#" class="corporate__link">${item.link}</a>
							</div>`
						)
					}).join('')}
				</div>

				<div class="corporate__block__btn">
					<a href="#" class="btn ${checkbox.checked ? "btn_avexima" : "btn_gc"}">${data.corporate.btn}</a>
				</div>
			</div>
		</section>`
	)
}

export { corporate }