// produtos.js
const dataModel = {
    categorias: [
        { id: 1, slug: 'hortifruti', nome: 'Hortifrúti' },
        { id: 2, slug: 'acougue', nome: 'Açougue' },
        { id: 3, slug: 'bebidas', nome: 'Bebidas' },
        { id: 4, slug: 'mercearia', nome: 'Mercearia' },
        { id: 5, slug: 'limpeza', nome: 'Limpeza' }
    ],
    produtos: [
        { id: 1, categoria_id: 4, nome: "Arroz Branco Tipo 1 5kg", preco_normal: 28.90, preco_assai: 26.50, unidade_venda: "un", qty_atacado: 3, imagem_url: "fas fa-bowl-rice", cor_bg: "text-amber-600", destaque: true },
        { id: 2, categoria_id: 4, nome: "Óleo de Soja 900ml", preco_normal: 6.50, preco_assai: 5.99, unidade_venda: "un", qty_atacado: 6, imagem_url: "fas fa-bottle-droplet", cor_bg: "text-yellow-500", destaque: true },
        { id: 3, categoria_id: 3, nome: "Refrigerante Cola 2L", preco_normal: 9.50, preco_assai: 8.79, unidade_venda: "un", qty_atacado: 6, imagem_url: "fas fa-bottle-water", cor_bg: "text-red-800", destaque: true },
        { id: 4, categoria_id: 2, nome: "Peito de Frango Congelado 1kg", preco_normal: 15.90, preco_assai: 13.90, unidade_venda: "kg", qty_atacado: 5, imagem_url: "fas fa-drumstick-bite", cor_bg: "text-orange-500", destaque: true },
        { id: 5, categoria_id: 5, nome: "Sabão em Pó 1,6kg", preco_normal: 22.90, preco_assai: 19.90, unidade_venda: "un", qty_atacado: 2, imagem_url: "fas fa-soap", cor_bg: "text-blue-600", destaque: false }
    ]
};

const apiService = {
    async fetchCategorias() {
        return new Promise(resolve => setTimeout(() => resolve(dataModel.categorias), 300));
    },
    
    async fetchProdutos(categoriaId = null, searchQuery = null) {
        return new Promise(resolve => setTimeout(() => {
            let filtrados = dataModel.produtos;
            if(categoriaId) filtrados = filtrados.filter(p => p.categoria_id === categoriaId);
            if(searchQuery) filtrados = filtrados.filter(p => p.nome.toLowerCase().includes(searchQuery.toLowerCase()));
            resolve(filtrados);
        }, 500));
    },

    async salvarCarrinho(userId, cartData) {
        localStorage.setItem('assaiClone_cart', JSON.stringify(cartData));
        return true;
    },

    carregarCarrinhoLocal() {
        return JSON.parse(localStorage.getItem('assaiClone_cart')) || [];
    }
};
