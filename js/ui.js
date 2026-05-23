// ui.js
const uiModule = {
    async loadAndRenderCategorias() {
        const nav = document.getElementById('categoryNav');
        const categorias = await apiService.fetchCategorias();
        
        nav.innerHTML = categorias.map(c => 
            `<li><a href="#" onclick="window.uiModule.filterByCategory(${c.id}, '${c.nome}'); return false;" class="block py-3 border-b-4 border-transparent hover:border-yellow-400 hover:text-yellow-400 transition-colors">${c.nome}</a></li>`
        ).join('') + `<li><a href="#" class="block py-3 border-b-4 border-transparent hover:border-white text-yellow-400"><i class="fas fa-tag mr-1"></i>Ofertas</a></li>`;
    },

    async loadAndRenderProdutos(categoriaId = null, searchQuery = null) {
        const grid = document.getElementById('productGrid');
        const loading = document.getElementById('loadingProducts');
        
        grid.innerHTML = '';
        loading.classList.remove('hidden');

        const produtos = await apiService.fetchProdutos(categoriaId, searchQuery);
        
        loading.classList.add('hidden');
        
        if(produtos.length === 0) {
            grid.innerHTML = '<p class="col-span-full text-center text-gray-500 py-10">Nenhum produto encontrado.</p>';
            return;
        }

        produtos.forEach(produto => {
            const priceParts = utils.splitPrice(produto.preco_assai);
            const card = document.createElement('article');
            card.className = "bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col relative group focus-within:ring-2 focus-within:ring-brand-red transform hover:-translate-y-1";
            
            card.innerHTML = `
                ${produto.destaque ? `<div class="absolute top-2 left-2 bg-brand-red text-white text-[10px] font-black px-2 py-1 rounded shadow-sm z-10 uppercase">OFERTA</div>` : ''}
                
                <div class="h-40 bg-white border-b border-gray-50 flex items-center justify-center p-4 relative overflow-hidden">
                    <div class="relative z-10 w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-md ${produto.cor_bg} group-hover:scale-110 transition-transform">
                        <i class="${produto.imagem_url} text-4xl"></i>
                    </div>
                </div>
                
                <div class="p-4 flex flex-col flex-grow">
                    <h3 class="text-sm font-bold text-brand-gray mb-3 line-clamp-2">${produto.nome}</h3>
                    <div class="mt-auto">
                        <div class="text-[11px] text-gray-500 mb-1">Varejo: <span class="line-through">${utils.formatPrice(produto.preco_normal)}</span></div>
                        <div class="bg-red-50 border border-red-100 rounded-lg p-2 mb-3">
                            <div class="text-[10px] font-black text-brand-red uppercase mb-0.5">Preço Atacado</div>
                            <div class="flex items-start text-brand-red mb-1">
                                <span class="text-sm font-bold mt-1 mr-0.5">R$</span>
                                <span class="text-2xl font-black leading-none">${priceParts.int}</span>
                                <span class="text-xs font-bold mt-0.5">,${priceParts.dec}</span>
                                <span class="text-[10px] font-bold mt-auto mb-0.5 ml-1 text-red-800">/${produto.unidade_venda}</span>
                            </div>
                            <div class="text-[9px] font-bold text-brand-darkRed bg-white inline-block px-1 rounded">A partir de ${produto.qty_atacado} un.</div>
                        </div>
                        <button onclick="window.cartModule.addItem(${produto.id})" class="w-full bg-white border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white font-bold py-2 rounded focus:outline-none focus:ring-4 focus:ring-brand-red/30 transition-all flex items-center justify-center gap-2">
                            <i class="fas fa-cart-plus"></i> Adicionar
                        </button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    },

    filterByCategory(id, name) {
        document.getElementById('sectionTitle').innerHTML = `${name} em <span class="text-brand-red">Destaque</span>`;
        this.loadAndRenderProdutos(id);
    },

    async handleSearch(e) {
        e.preventDefault();
        const query = document.getElementById('searchInput').value;
        document.getElementById('sectionTitle').innerHTML = `Resultados para: <span class="text-brand-red">${query}</span>`;
        this.loadAndRenderProdutos(null, query);
    },

    updateCartUI() {
        if (!window.cartModule) return;
        
        const count = document.getElementById('cartCount');
        const container = document.getElementById('cartItems');
        const totalEl = document.getElementById('cartTotal');
        const emptyMsg = document.getElementById('emptyCartMessage');
        const items = window.cartModule.state.items;
        const totalValue = window.cartModule.calculateTotal();

        const totalItems = items.reduce((sum, item) => sum + item.quantidade, 0);
        count.textContent = totalItems;

        if (items.length === 0) {
            Array.from(container.children).forEach(c => { if(c.id !== 'emptyCartMessage') c.remove(); });
            emptyMsg.style.display = 'block';
            totalEl.textContent = 'R$ 0,00';
            return;
        }

        emptyMsg.style.display = 'none';
        Array.from(container.children).forEach(c => { if(c.id !== 'emptyCartMessage') c.remove(); });

        items.forEach(item => {
            const p = item.produto;
            const isWholesale = item.quantidade >= p.qty_atacado;
            const price = isWholesale ? p.preco_assai : p.preco_normal;

            const el = document.createElement('div');
            el.className = "bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex gap-3 relative animate-fadeIn";
            el.innerHTML = `
                ${isWholesale ? '<div class="absolute -top-2 -left-2 bg-yellow-400 text-brand-gray text-[8px] font-black px-1 py-0.5 rounded shadow-sm z-10"><i class="fas fa-tag"></i> Atacado</div>' : ''}
                <div class="w-14 h-14 bg-gray-50 rounded flex items-center justify-center ${p.cor_bg}"><i class="${p.imagem_url} text-2xl"></i></div>
                <div class="flex-grow flex flex-col justify-between">
                    <h4 class="text-xs font-bold text-brand-gray leading-tight pr-4">${p.nome}</h4>
                    <div class="flex items-center justify-between mt-2">
                        <div class="flex items-center border rounded-md bg-gray-50 h-6">
                            <button onclick="window.cartModule.updateQuantity(${p.id}, -1)" class="w-6 hover:bg-gray-200"><i class="fas fa-minus text-[10px]"></i></button>
                            <span class="w-6 text-center text-xs font-bold bg-white">${item.quantidade}</span>
                            <button onclick="window.cartModule.updateQuantity(${p.id}, 1)" class="w-6 hover:bg-gray-200"><i class="fas fa-plus text-[10px]"></i></button>
                        </div>
                        <div class="text-xs font-bold">${utils.formatPrice(price * item.quantidade)}</div>
                    </div>
                </div>
                <button onclick="window.cartModule.removeItem(${p.id})" class="absolute top-2 right-2 text-gray-300 hover:text-red-500"><i class="fas fa-trash-alt"></i></button>
            `;
            container.appendChild(el);
        });

        totalEl.textContent = utils.formatPrice(totalValue);
    },

    toggleCart(forceOpen = false) {
        const modal = document.getElementById('cartModal');
        const overlay = document.getElementById('cartOverlay');
        const isClosed = modal.classList.contains('translate-x-full');
        
        if (forceOpen || isClosed) {
            modal.classList.remove('translate-x-full');
            overlay.classList.remove('hidden');
            setTimeout(() => overlay.classList.remove('opacity-0'), 10);
            document.body.style.overflow = 'hidden';
        } else {
            modal.classList.add('translate-x-full');
            overlay.classList.add('opacity-0');
            setTimeout(() => overlay.classList.add('hidden'), 300);
            document.body.style.overflow = '';
        }
    },

    toggleModal(id) {
        const modal = document.getElementById(id);
        if (modal.classList.contains('active')) {
            modal.classList.remove('active');
            setTimeout(() => modal.classList.add('opacity-0'), 10);
            document.body.style.overflow = '';
        } else {
            modal.classList.add('active');
            setTimeout(() => modal.classList.remove('opacity-0'), 10);
            document.body.style.overflow = 'hidden';
        }
    },

    acceptCookies() {
        localStorage.setItem('assaiClone_lgpd', 'true');
        document.getElementById('cookieBanner').classList.add('translate-y-full');
    },

    currentSlide: 0,
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % 2;
        document.getElementById('carousel').style.transform = `translateX(-${this.currentSlide * 100}%)`;
    },
    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + 2) % 2;
        document.getElementById('carousel').style.transform = `translateX(-${this.currentSlide * 100}%)`;
    }
};
window.uiModule = uiModule;
