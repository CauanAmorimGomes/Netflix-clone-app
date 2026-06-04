# 🎬 ActionFlix - Clone Netflix Focado em Ação e Super-Heróis

Um clone profissional do Netflix construído com **React**, **TypeScript**, **Vite** e **Tailwind CSS**, com design moderno e totalmente responsivo, focado em filmes de ação e super-heróis.

![React](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8) ![Vite](https://img.shields.io/badge/Vite-7-646cff)

## ✨ Características Principais

### 🎯 Funcionalidades
- **Catálogo Dinâmico** - Dados em tempo real da API TMDB
- **Foco em Ação** - Categorias especializadas em filmes de ação e super-heróis
- **Busca em Tempo Real** - Pesquise qualquer filme ou série instantaneamente
- **Detalhes Completos** - Trailers, avaliações, gêneros e conteúdo similar
- **100% Responsivo** - Design adaptado para mobile, tablet e desktop
- **Animações Suaves** - Transições profissionais e efeitos modernos
- **Interface Moderna** - Design atualizado e atraente

### 🦸 Categorias de Filmes
- 🦸 Filmes de Super-Heróis
- ⚡ Marvel Cinematic Universe
- 🦇 DC Universe
- 💥 Top Filmes de Ação
- 🔥 Em Alta Agora
- 🎬 Ação e Aventura
- 🌟 Aventura Épica
- 🎯 Thriller de Ação

## 🛠️ Tecnologias Utilizadas

- **React 18** - Hooks modernos e componentes funcionais
- **TypeScript** - Segurança de tipos completa
- **Vite** - Build super rápido
- **Tailwind CSS** - Estilização utility-first
- **Axios** - Cliente HTTP para API
- **React Icons** - Ícones profissionais
- **TMDB API** - Dados reais de filmes

## 🚀 Começando

### Pré-requisitos
- Node.js (v18 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd actionflix
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra seu navegador em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

O build otimizado estará na pasta `dist`.

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Header.tsx          # Navegação com busca
│   ├── Hero.tsx            # Seção hero com destaque
│   ├── MovieRow.tsx        # Linha de filmes com scroll horizontal
│   ├── MovieModal.tsx      # Modal com detalhes do filme
│   ├── SearchResults.tsx   # Página de resultados de busca
│   └── Footer.tsx          # Rodapé
├── services/
│   └── tmdb.ts            # Integração com API TMDB
├── App.tsx                # Componente principal
├── main.tsx              # Ponto de entrada
└── index.css             # Estilos globais e animações
```

## 🎨 Destaques de Design

### Hero Section Moderna
- Background com zoom sutil animado
- Overlays de gradiente para melhor legibilidade
- Badges de destaque e avaliação
- Botões grandes e atrativos com animações hover
- Design totalmente responsivo

### Cards de Filmes Aprimorados
- Efeito hover com scale e elevação
- Overlay com informações ao passar o mouse
- Badges de avaliação sempre visíveis
- Botão de play integrado
- Transições suaves

### Modal de Detalhes Rico
- Player de trailer do YouTube integrado
- Grid de informações (ano, duração, idioma)
- Seção de sinopse destacada
- Badges de gêneros com gradiente
- Grid de filmes similares

### Header Responsivo
- Logo moderna "ActionFlix"
- Barra de busca expansível
- Navegação com efeitos de hover
- Background blur quando scrollado
- Transições suaves

## 📱 Responsividade

### Mobile (< 640px)
- Layout otimizado para toque
- Grid de 2 colunas na busca
- Navegação simplificada
- Textos e botões ajustados

### Tablet (640px - 1024px)
- Grid de 3-4 colunas
- Navegação completa
- Cards maiores

### Desktop (> 1024px)
- Grid de até 6 colunas
- Efeitos hover completos
- Layout expansivo

## 🎯 Funcionalidades Detalhadas

### Busca Inteligente
- Busca em tempo real
- Resultados filtrados
- Grid responsivo
- Estado vazio amigável

### Hero Dinâmico
- Filme aleatório de super-heróis
- Avaliação em destaque
- Descrição truncada
- Botões de ação

### Rows de Filmes
- Scroll horizontal suave
- Setas de navegação
- Cards com hover rico
- Modo grande e pequeno

### Modal Completo
- Trailer automático
- Informações completas
- Filmes similares
- Design imersivo

## ⚡ Otimizações

- **Lazy Loading** - Imagens carregam sob demanda
- **Build Otimizado** - ~95KB gzipped
- **Animações Performance** - 60 FPS
- **Code Splitting** - Chunks otimizados
- **Cache de API** - Requisições otimizadas

## 🌟 Diferenciais

1. **Design Moderno** - Interface atualizada e atraente
2. **Foco Temático** - Especializado em ação e heróis
3. **Responsividade Total** - Funciona em qualquer dispositivo
4. **Animações Suaves** - Transições profissionais
5. **Código Limpo** - TypeScript e boas práticas
6. **Performance** - Build otimizado e rápido

## 🎓 Aprendizados Demonstrados

- Arquitetura de componentes React
- Gerenciamento de estado com hooks
- Integração com API externa
- Design responsivo avançado
- TypeScript em aplicações React
- Animações CSS modernas
- Otimizações de performance

## 📄 Licença

Projeto de portfólio criado para fins educacionais. Todos os dados de filmes são fornecidos pela API TMDB.

## 🤝 Contribuindo

Este é um projeto de portfólio, mas sugestões e feedback são sempre bem-vindos!

## 👨‍💻 Autor

Criado como projeto de portfólio profissional para demonstrar habilidades em desenvolvimento web moderno.

---

**Nota:** Este é um clone criado para fins educacionais. Todos os direitos da marca Netflix pertencem à Netflix, Inc. Este projeto usa a API TMDB para dados de filmes.

## 🚀 Deploy Fácil

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Arraste a pasta dist/ para netlify.com
```

---

**ActionFlix** - O melhor destino para filmes de ação e super-heróis! 🎬🦸‍♂️
