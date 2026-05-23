// auth.js
const authModule = {
    async handleLogin(e) {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Autenticando...';
        
        const email = document.getElementById('authEmail').value;
        const password = document.getElementById('authPassword').value;
        
        const { data, error } = await supabaseClientMock.auth.signIn(email, password);
        
        if(data.user) {
            document.getElementById('userStatusLabel').innerText = "Minha Conta";
            alert(`Login simulado com sucesso para: ${data.user.email}`);
            if(window.uiModule) window.uiModule.toggleModal('loginModal');
        }
        
        btn.innerHTML = 'Entrar / Cadastrar';
        e.target.reset();
    }
};
window.authModule = authModule;
