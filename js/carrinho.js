// carrinho.js
const cartModule = {
    state: {
        items: [],
    },

    init() {
        this.state.items = apiService.carregarCarrinhoLocal();
        if(window.uiModule) window.uiModule.updateCartUI();
    },

    addItem(produtoId) {
        const produto = dataModel.produtos.find(p => p.id === produtoId);
        if (!produto) return;

        const existingItem = this.state.items.find(i => i.produto.id === produtoId);
        if (existingItem) {
            existingItem.quantidade += 1;
        } else {
            this.state.items.push({ produto, quantidade: 1 });
        }

        this.save();
        if(window.uiModule) {
            window.uiModule.updateCartUI();
            window.uiModule.toggleCart(true);
        }
    },

    updateQuantity(produtoId, change) {
        const item = this.state.items.find(i => i.produto.id === produtoId);
        if (item) {
            item.quantidade += change;
            if (item.quantidade <= 0) {
                this.state.items = this.state.items.filter(i => i.produto.id !== produtoId);
            }
            this.save();
            if(window.uiModule) window.uiModule.updateCartUI();
        }
    },

    removeItem(produtoId) {
        this.state.items = this.state.items.filter(i => i.produto.id !== produtoId);
        this.save();
        if(window.uiModule) window.uiModule.updateCartUI();
    },

    save() {
        apiService.salvarCarrinho(supabaseClientMock.auth.user?.id, this.state.items);
    },

    calculateTotal() {
        return this.state.items.reduce((total, item) => {
            const isWholesale = item.quantidade >= item.produto.qty_atacado;
            const price = isWholesale ? item.produto.preco_assai : item.produto.preco_normal;
            return total + (price * item.quantidade);
        }, 0);
    },

    checkout() {
        if(this.state.items.length === 0) return alert("Carrinho vazio!");
        alert("Simulação de finalização. Em produção, isso iria para um gateway de pagamento.");
        this.state.items = [];
        this.save();
        if(window.uiModule) {
            window.uiModule.updateCartUI();
            window.uiModule.toggleCart();
        }
    }
};
window.cartModule = cartModule;
