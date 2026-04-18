# Portfólio Profissional - Maria Lucicleide da Silva Dias

Portfólio profissional responsivo desenvolvido com **HTML5**, **CSS3** e **JavaScript puro**, sem dependências externas.

## 📋 Características

✅ **Estrutura Semântica HTML5**
- Cabeçalho com menu de navegação
- Seção "Sobre Mim" com apresentação profissional
- Seção "Meus Projetos" com renderização dinâmica
- Seção "Contato" com botão WhatsApp
- Rodapé

✅ **Estilização Responsiva**
- Utiliza **Flexbox** e **Grid** para layouts flexíveis
- Design responsivo para desktop, tablet e mobile
- Paleta de cores profissional com tema rosa/pink
- Animações suaves e transições

✅ **Interatividade com JavaScript**
- Array de objetos contendo os projetos
- Renderização dinâmica dos projetos no DOM
- Navegação suave entre seções
- Efeitos de scroll no cabeçalho

## 📁 Estrutura do Projeto

```
portfolio-maria-vanilla/
├── index.html          # Estrutura HTML semântica
├── style.css           # Estilos CSS com Flexbox/Grid
├── script.js           # Lógica JavaScript e renderização dinâmica
├── foto-perfil.jpg     # Foto de perfil (substitua pela sua)
└── README.md           # Este arquivo
```

## 🚀 Como Usar

### 1. Clonar o Repositório
```bash
git clone https://github.com/seu-usuario/portfolio-maria.git
cd portfolio-maria
```

### 2. Adicionar a Foto de Perfil
- Substitua o arquivo `foto-perfil.jpg` pela sua foto
- Certifique-se de que o arquivo está na raiz do projeto

### 3. Abrir no Navegador
Simplesmente abra o arquivo `index.html` no seu navegador:
```bash
# No macOS
open index.html

# No Windows
start index.html

# No Linux
xdg-open index.html
```

Ou use um servidor local:
```bash
# Python 3
python -m http.server 8000

# Node.js (com http-server)
npx http-server
```

## 🎨 Personalização

### Adicionar Novos Projetos
Edite o arquivo `script.js` e adicione novos objetos ao array `projetos`:

```javascript
const projetos = [
    {
        titulo: "Seu Novo Projeto",
        descricao: "Descrição do projeto",
        status: "Em andamento",
        tecnologias: ["React", "Node.js"],
        link: "#"
    },
    // ... mais projetos
];
```

### Alterar Cores
Edite as variáveis CSS em `style.css`:

```css
:root {
    --primary-color: #ec4899;      /* Cor principal */
    --bg-color: #ffedfc;           /* Cor de fundo */
    --text-dark: #1f2937;          /* Cor do texto escuro */
    /* ... outras variáveis */
}
```

### Alterar Informações Pessoais
Edite o arquivo `index.html`:
- Nome e apresentação na seção "Sobre Mim"
- Número do WhatsApp no botão de contato
- Foto de perfil

## 📱 Responsividade

O portfólio é totalmente responsivo e se adapta a:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (até 480px)

## 🔧 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Flexbox, Grid, Media Queries
- **JavaScript** - Renderização dinâmica e interatividade
- **SVG** - Ícone do WhatsApp

## 📝 Funcionalidades

### Navegação
- Menu sticky que fica fixo ao fazer scroll
- Links com scroll suave para as seções
- Efeito visual ao passar o mouse

### Projetos Dinâmicos
- Array de objetos JavaScript
- Renderização automática dos projetos
- Cards com hover effects
- Exibição de tecnologias utilizadas

### Contato
- Botão WhatsApp com link direto
- Mensagem pré-configurada
- Abre em nova aba

## 🌐 Deploy

### GitHub Pages
1. Faça push do código para o GitHub
2. Vá para Settings > Pages
3. Selecione "main branch" como source
4. Seu portfólio estará disponível em `https://seu-usuario.github.io/portfolio-maria`

### Outras Plataformas
- **Netlify**: Conecte seu repositório GitHub
- **Vercel**: Faça deploy em um clique
- **Servidor próprio**: Copie os arquivos para seu servidor

## 📞 Contato

- **WhatsApp**: +55 89 98107-0346
- **Mensagem padrão**: "Olá vim do seu portfolio"

## 📄 Licença

Este projeto é de código aberto e pode ser utilizado livremente.

## ✨ Melhorias Futuras

- [ ] Adicionar seção de habilidades
- [ ] Implementar formulário de contato
- [ ] Adicionar modo escuro
- [ ] Integrar com API de portfólio
- [ ] Adicionar animações mais avançadas

---

**Desenvolvido com ❤️ por Maria Lucicleide da Silva Dias**
