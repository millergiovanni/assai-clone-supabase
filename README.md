# Assaí Atacadista - Clone Educacional

Este é um projeto front-end desenvolvido como um clone educacional da interface do Assaí Atacadista, com arquitetura modular, responsiva e pronta para ser conectada a um backend real (Supabase).

## 🚀 Como fazer o Deploy na Vercel

Este projeto está pronto para ser publicado na Vercel em poucos cliques.

### Passo a passo:
1. Envie este repositório para o **GitHub**.
2. Acesse [Vercel.com](https://vercel.com/) e faça login.
3. Clique em **Add New... > Project**.
4. Importe o repositório do GitHub.
5. O _Framework Preset_ deve ser mantido como **Other** (HTML/JS puro).
6. Expanda a seção **Environment Variables** e adicione as variáveis do Supabase (veja o `.env.example`).
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Clique em **Deploy**.

Pronto! Seu site estará online com HTTPS automático.

## 🛠 Arquitetura do Código
O projeto utiliza Vanilla JavaScript estruturado em **ES Modules**, Tailwind CSS (via CDN para agilidade) e uma separação de responsabilidades limpa:
- `js/supabase-client.js`: Conexão e Mock do banco de dados/Auth.
- `js/produtos.js`: Lógica de busca de categorias e produtos.
- `js/carrinho.js`: Gerenciamento de estado do carrinho.
- `js/auth.js`: Lógica de autenticação.
- `js/ui.js`: Manipulação do DOM (modais, alertas, renderização).

## 🗄 Conectando ao Supabase Real
Atualmente o projeto utiliza um *Mock* (simulação) de dados para funcionar sem banco. Para ativar o Supabase real:
1. Crie seu projeto no [Supabase](https://supabase.com).
2. Execute o script SQL sugerido no rodapé do projeto para criar as tabelas `produtos`, `categorias` e `carrinho_items`.
3. Adicione o SDK oficial do Supabase no `index.html`.
4. No arquivo `js/supabase-client.js`, remova os *mocks* e utilize a instância real criada.
