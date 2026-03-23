# Ponto Lar — E-commerce de Eletrodomésticos

Aplicação fullstack de e-commerce para venda de eletrodomésticos, com catálogo de produtos, carrinho de compras, finalização de pedidos e rastreamento de entrega.

## Funcionalidades

- Listagem de 50 produtos com imagem, nome e preço
- Busca de produtos por nome em tempo real
- Adição ao carrinho com seleção de quantidade
- Carrinho persistido no backend com atualização de quantidade
- Seleção de modalidade de entrega por item (grátis, expressa ou ultra-expressa) com cálculo de prazo e taxa
- Resumo de pagamento com total de produtos e frete
- Finalização de pedido com esvaziamento automático do carrinho
- Página de pedidos com histórico completo
- Rastreamento individual de pedido por ID com status e previsão de entrega
- Notificações de ação via toast (react-toastify)
- Layout responsivo com menu mobile

## Tecnologias Utilizadas

### Frontend
- **React.js** — componentização, gerenciamento de estado com hooks (`useState`, `useEffect`) e roteamento com React Router DOM
- **Axios** — requisições HTTP para comunicação com a API
- **React Toastify** — notificações de feedback ao usuário
- **React Icons** — ícone de carrinho (FaShoppingCart)
- **CSS3** — estilização por módulo de página/componente

### Backend
- **Node.js + Express** — servidor REST com três rotas principais: `/products`, `/cart` e `/orders`
- **CORS** — habilitado para comunicação entre frontend e backend em portas diferentes
- **body-parser** — parsing do corpo das requisições JSON

## Arquitetura da API

### Produtos — `/products`
| Método | Rota | Descrição |
|---|---|---|
| GET | `/products` | Lista todos os produtos |
| GET | `/products/:id` | Retorna produto por ID |
| POST | `/products` | Cria novo produto |
| PUT | `/products/:id` | Atualiza produto |
| DELETE | `/products/:id` | Remove produto |

### Carrinho — `/cart`
| Método | Rota | Descrição |
|---|---|---|
| GET | `/cart` | Lista itens do carrinho |
| POST | `/cart` | Adiciona item ao carrinho |
| PUT | `/cart/:productId` | Atualiza quantidade ou data de entrega |
| DELETE | `/cart/:productId` | Remove item específico |
| DELETE | `/cart` | Esvazia o carrinho |

### Pedidos — `/orders`
| Método | Rota | Descrição |
|---|---|---|
| GET | `/orders` | Lista todos os pedidos |
| POST | `/orders` | Cria novo pedido |
| PUT | `/orders/:id` | Atualiza status do pedido |
| GET | `/orders/:id/tracking` | Retorna status e previsão de entrega |

## Estrutura do Projeto

```
/
├── backend/
│   ├── server.js
│   └── routes/
│       ├── products.js
│       ├── cart.js
│       └── orders.js
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── CartIcon.jsx
    │   │   └── ProductCard.jsx
    │   └── pages/
    │       ├── Home/
    │       │   ├── HomePage.jsx
    │       │   └── Products.jsx
    │       ├── Cart/
    │       │   ├── CartPage.jsx
    │       │   ├── NewOrder.jsx
    │       │   ├── ProductOrder.jsx
    │       │   └── OrderDetails.jsx
    │       ├── Orders/
    │       │   ├── OrdersPage.jsx
    │       │   ├── OrderCard.jsx
    │       │   └── OrderProd.jsx
    │       ├── Search/
    │       │   ├── SearchPage.jsx
    │       │   └── SearchResponse.jsx
    │       └── Tracking/
    │           └── TrackOrderPage.jsx
    └── public/
        └── *.webp
```

## Como Executar

### Pré-requisitos

- Node.js instalado
- npm instalado

### Backend

1. Acesse a pasta do backend:
   ```bash
   cd backend
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor:
   ```bash
   node server.js
   ```

   O backend ficará disponível em `http://localhost:5000`.

### Frontend

1. Em outro terminal, acesse a pasta do frontend:
   ```bash
   cd frontend
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie a aplicação:
   ```bash
   npm run dev
   ```

   O frontend ficará disponível em `http://localhost:5173`.

> O backend deve estar rodando antes de iniciar o frontend.

## Autor

Mateus Hahn — mateushahn333@gmail.com

- GitHub: [github.com/mateushahndev](https://github.com/mateushahndev)
- LinkedIn: [linkedin.com/in/mateushahndev](https://www.linkedin.com/in/mateushahndev)