// supabase-client.js
const config = {
    SUPABASE_URL: 'https://xyzcompany.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
};

const supabaseClientMock = {
    auth: {
        user: null,
        signIn: async (email, password) => {
            return new Promise(resolve => setTimeout(() => {
                supabaseClientMock.auth.user = { id: 'uuid-123', email };
                resolve({ data: { user: supabaseClientMock.auth.user }, error: null });
            }, 800));
        },
        signOut: async () => {
            supabaseClientMock.auth.user = null;
            return { error: null };
        }
    }
};

const utils = {
    formatPrice(price) {
        return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });
    },
    splitPrice(price) {
        const parts = price.toFixed(2).replace('.', ',').split(',');
        return { int: parts[0], dec: parts[1] };
    }
};
