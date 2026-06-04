## SDD — Software Design Document — Bier Punkt

**Versão:** 1.0 | **Data:** 04/06/2026

---

### 1. Visão Geral da Arquitetura

```
┌─────────────────────────────────────────────────┐
│                    FRONTEND                      │
│         Next.js 14+ (App Router)                 │
│         TypeScript + Tailwind CSS                │
│         shadcn/ui Components                     │
└──────────────────────┬──────────────────────────┘
                       │ HTTP/HTTPS
┌──────────────────────▼──────────────────────────┐
│                   BACKEND                        │
│         Next.js API Routes / Route Handlers      │
│         + tRPC (opcional)                        │
└──────────────────────┬──────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
   ┌────▼────┐   ┌─────▼─────┐  ┌────▼────┐
   │ Prisma  │   │  Redis    │  │ External│
   │  ORM    │   │  Cache    │  │ APIs    │
   └────┬────┘   └───────────┘  └─────────┘
        │
   ┌────▼────────────┐
   │   PostgreSQL    │
   │  (Supabase)     │
   └─────────────────┘
```

---

### 2. Stack Tecnológica

| Camada | Tecnologia | Justificativa |
|---|---|---|
| **Frontend** | Next.js 14+ (App Router) | SSR/SSG para SEO, performance, ecossistema React |
| **UI** | Tailwind CSS + shadcn/ui | Design system consistente, responsivo |
| **Linguagem** | TypeScript | Type safety, melhor DX |
| **Backend** | Next.js API Routes | Co-located com frontend, serverless |
| **ORM** | Prisma | Type-safe, migrations, DX excelente |
| **Banco** | PostgreSQL (Supabase) | Robusto, escalável, grátis para começar |
| **Cache** | Redis (Upstash) | Sessões, cache de catálogo, rate limiting |
| **Auth** | NextAuth.js v5 | Google OAuth + credentials, JWT |
| **Pagamento** | Mercado Pago | PIX + cartão + boleto, popular no Brasil |
| **Frete** | Melhor Envio API | Cotação de múltiplas transportadoras |
| **Storage** | Cloudinary | Imagens otimizadas, CDN global |
| **Analytics** | Google Analytics 4 | Métricas de conversão |
| **Deploy** | Vercel + Supabase | Zero config, preview automático |
| **Linting** | ESLint + Prettier | Código consistente |

---

### 3. Estrutura de Diretórios

```
bier-punkt/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Rotas de autenticação
│   │   ├── login/
│   │   ├── register/
│   │   └── forgot-password/
│   ├── (shop)/                   # Rotas da loja
│   │   ├── produtos/
│   │   │   ├── [slug]/
│   │   │   └── page.tsx
│   │   ├── carrinho/
│   │   ├── checkout/
│   │   └── pedido/
│   ├── (user)/                   # Rotas do usuário
│   │   ├── perfil/
│   │   ├── pedidos/
│   │   └── enderecos/
│   ├── delivery/
│   ├── blog/
│   │   ├── [slug]/
│   │   └── page.tsx
│   ├── admin/                    # Painel admin
│   │   ├── produtos/
│   │   ├── pedidos/
│   │   └── page.tsx
│   ├── api/                      # API Routes
│   │   ├── auth/
│   │   ├── produtos/
│   │   ├── pedidos/
│   │   ├── checkout/
│   │   ├── frete/
│   │   └── webhook/
│   ├── layout.tsx
│   └── page.tsx
├── components/                   # Componentes React
│   ├── ui/                       # shadcn/ui components
│   ├── layout/                   # Header, Footer, Sidebar
│   ├── product/                  # ProductCard, ProductGrid
│   ├── cart/                     # CartItem, CartSummary
│   └── checkout/                 # CheckoutForm, PaymentStep
├── lib/                          # Utilitários
│   ├── prisma.ts                 # Prisma client singleton
│   ├── auth.ts                   # NextAuth config
│   ├── mercadopago.ts            # MP client
│   ├── melhor-envio.ts           # Frete API
│   └── cloudinary.ts             # Upload config
├── prisma/                       # Schema do banco
│   ├── schema.prisma
│   └── seed.ts
├── public/                       # Assets estáticos
├── hooks/                        # Custom React hooks
├── types/                        # Tipos TypeScript
└── config/                       # Configurações
    ├── site.ts                   # Dados do site
    └── navigation.ts             # Menus
```

---

### 4. Modelos de Dados (Prisma Schema)

```prisma
// Usuário
model User {
  id            String    @id @default(cuid())
  name          String?
  email         String?   @unique
  emailVerified DateTime?
  image         String?
  password      String?
  cpf           String?   @unique
  phone         String?
  role          Role      @default(CUSTOMER)
  accounts      Account[]
  sessions      Session[]
  orders        Order[]
  addresses     Address[]
  reviews       Review[]
  wishlist      Wishlist[]
  cart          Cart?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

enum Role {
  CUSTOMER
  ADMIN
}

// Produto
model Product {
  id          String   @id @default(cuid())
  name        String
  slug        String   @unique
  description String?
  price       Decimal  @db.Decimal(10, 2)
  comparePrice Decimal? @db.Decimal(10, 2)
  sku         String?  @unique
  stock       Int      @default(0)
  weight      Decimal? @db.Decimal(8, 2) // em gramas
  images      ProductImage[]
  category    Category @relation(fields: [categoryId], references: [id])
  categoryId  String
  brand       Brand?   @relation(fields: [brandId], references: [id])
  brandId     String?
  tags        String[] // estilos de cerveja associados
  reviews     Review[]
  orderItems  OrderItem[]
  cartItems   CartItem[]
  wishlistItems Wishlist[]
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([categoryId])
  @@index([brandId])
  @@index([price])
}

model ProductImage {
  id        String  @id @default(cuid())
  url       String
  alt       String?
  product   Product @relation(fields: [productId], references: [id])
  productId String
  sortOrder Int     @default(0)
}

// Categoria
model Category {
  id          String     @id @default(cuid())
  name        String
  slug        String     @unique
  description String?
  image       String?
  parentId    String?
  parent      Category?  @relation("CategoryTree", fields: [parentId], references: [id])
  children    Category[] @relation("CategoryTree")
  products    Product[]
  sortOrder   Int        @default(0)
}

// Marca
model Brand {
  id       String    @id @default(cuid())
  name     String
  slug     String    @unique
  logo     String?
  products Product[]
}

// Pedido
model Order {
  id            String      @id @default(cuid())
  number        String      @unique // Ex: BP-20260604-001
  status        OrderStatus @default(PENDING)
  user          User        @relation(fields: [userId], references: [id])
  userId        String
  items         OrderItem[]
  shippingAddress Json // snapshot do endereço
  billingAddress  Json?
  subtotal      Decimal     @db.Decimal(10, 2)
  shippingCost  Decimal     @db.Decimal(10, 2) @default(0)
  discount      Decimal     @db.Decimal(10, 2) @default(0)
  total         Decimal     @db.Decimal(10, 2)
  paymentMethod PaymentMethod
  paymentId     String?     // ID no gateway
  paymentStatus PaymentStatus @default(PENDING)
  notes         String?
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt

  @@index([userId])
  @@index([status])
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
}

enum PaymentMethod {
  PIX
  CREDIT_CARD
  BOLETO
}

enum PaymentStatus {
  PENDING
  PAID
  REFUNDED
  FAILED
}

model OrderItem {
  id        String  @id @default(cuid())
  order     Order   @relation(fields: [orderId], references: [id])
  orderId   String
  product   Product @relation(fields: [productId], references: [id])
  productId String
  name      String  // snapshot do nome
  price     Decimal @db.Decimal(10, 2) // snapshot do preço
  quantity  Int
}

// Carrinho
model Cart {
  id        String     @id @default(cuid())
  user      User       @relation(fields: [userId], references: [id])
  userId    String     @unique
  items     CartItem[]
  coupon    String?
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt
}

model CartItem {
  id        String  @id @default(cuid())
  cart      Cart    @relation(fields: [cartId], references: [id])
  cartId    String
  product   Product @relation(fields: [productId], references: [id])
  productId String
  quantity  Int     @default(1)

  @@unique([cartId, productId])
}

// Endereço
model Address {
  id        String  @id @default(cuid())
  user      User    @relation(fields: [userId], references: [id])
  userId    String
  label     String? // Ex: "Casa", "Trabalho"
  street    String
  number    String
  complement String?
  neighborhood String
  city      String
  state     String
  zipCode   String
  isDefault Boolean @default(false)

  @@index([userId])
}

// Avaliação
model Review {
  id        String   @id @default(cuid())
  user      User     @relation(fields: [userId], references: [id])
  userId    String
  product   Product  @relation(fields: [productId], references: [id])
  productId String
  rating    Int      // 1-5
  comment   String?
  createdAt DateTime @default(now())

  @@unique([userId, productId])
}

// Lista de desejos
model Wishlist {
  id        String  @id @default(cuid())
  user      User    @relation(fields: [userId], references: [id])
  userId    String
  product   Product @relation(fields: [productId], references: [id])
  productId String
  createdAt DateTime @default(now())

  @@unique([userId, productId])
}

// Blog
model BlogPost {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  content     String   // MDX
  excerpt     String?
  coverImage  String?
  author      String
  tags        String[]
  style       String?  // Estilo de cerveja associado
  difficulty  String?  // Fácil, Médio, Difícil
  prepTime    Int?     // minutos
  isPublished Boolean  @default(false)
  publishedAt DateTime?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

---

### 5. API Routes

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/produtos` | Listar produtos (com filtros, paginação) |
| `GET` | `/api/produtos/[slug]` | Detalhe do produto |
| `GET` | `/api/categorias` | Listar categorias |
| `GET` | `/api/marcas` | Listar marcas |
| `POST` | `/api/carrinho` | Adicionar item ao carrinho |
| `GET` | `/api/carrinho` | Obter carrinho do usuário |
| `PATCH` | `/api/carrinho/[itemId]` | Atualizar quantidade |
| `DELETE` | `/api/carrinho/[itemId]` | Remover item |
| `POST` | `/api/checkout` | Criar pedido |
| `POST` | `/api/webhook/mercadopago` | Webhook de pagamento |
| `GET` | `/api/frete` | Calcular frete |
| `GET` | `/api/pedidos` | Listar pedidos do usuário |
| `GET` | `/api/pedidos/[id]` | Detalhe do pedido |
| `POST` | `/api/auth/[...nextauth]` | NextAuth routes |
| `POST` | `/api/reviews` | Criar avaliação |
| `GET` | `/api/blog` | Listar posts |
| `GET` | `/api/blog/[slug]` | Detalhe do post |

---

### 6. Integrações Externas

#### 6.1 Mercado Pago
```
Checkout → Criar preferência → Redirecionar para pagamento
Webhook ← Receber notificação de pagamento
```

#### 6.2 Melhor Envio
```
Carrinho → Consultar frete por CEP → Retornar opções e preços
```

#### 6.3 Cloudinary
```
Admin → Upload de imagem → Otimização automática → URL pública
```

#### 6.4 Supabase
```
Prisma → Connection pooling → PostgreSQL managed
Auth → NextAuth.js (JWT)
Storage → Cloudinary (preferido)
```

---

### 7. Autenticação e Autorização

```typescript
// middleware.ts
export { default } from "next-auth/middleware"

export const config = {
  matcher: [
    "/checkout/:path*",
    "/perfil/:path*",
    "/pedidos/:path*",
    "/admin/:path*",
  ],
}
```

- **Páginas públicas:** Home, catálogo, produto, blog
- **Páginas autenticadas:** Checkout, perfil, pedidos
- **Páginas admin:** Painel admin (role ADMIN required)

---

### 8. Estratégia de Cache

| Recurso | Estratégia | TTL |
|---|---|---|
| Categorias | SSG (build time) | Revalidar a cada 1h |
| Produtos (listagem) | ISR | 60s |
| Produto (detalhe) | ISR | 120s |
| Blog posts | SSG | Revalidar a cada 1h |
| Frete | Cache por CEP | 5min |
| Sessão de usuário | Redis | 30 dias |
| Carrinho | Redis | 30 dias |

---

### 9. SEO Strategy

```typescript
// app/produtos/[slug]/page.tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const product = await getProduct(params.slug)
  return {
    title: `${product.name} | Bier Punkt`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.images[0].url],
    },
  }
}
```

- Schema.org Product markup
- Sitemap dinâmico via `app/sitemap.ts`
- Robots.txt em `public/robots.txt`
- Canonical URLs

---

### 10. Variáveis de Ambiente

```env
# Database
DATABASE_URL=postgresql://...

# Auth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

# Mercado Pago
MP_ACCESS_TOKEN=...
MP_PUBLIC_KEY=...
MP_WEBHOOK_SECRET=...

# Melhor Envio
MELHOR_ENVIO_TOKEN=...

# Cloudinary
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Redis
REDIS_URL=redis://...

# Analytics
NEXT_PUBLIC_GA_ID=G-...
```

---

### 11. Plano de Deploy

| Ambiente | Plataforma | Domínio |
|---|---|---|
| **Produção** | Vercel + Supabase | bierpunkt.com.br |
| **Preview** | Vercel (automático) | preview.bierpunkt.com.br |
| **Dev local** | localhost:3000 | - |

#### Pipeline de CI/CD:
1. Push para `main` → Deploy automático (Vercel)
2. Pull Request → Preview branch automática
3. Tests + Lint antes do merge
4. Lighthouse CI para performance

---

### 12. Considerações de Performance

- **Imagens:** Cloudinary com auto-otimização (WebP, avif)
- **Code splitting:** Automático via App Router
- **Fontes:** next/font para optimização
- **Bundle analyzer:** `@next/bundle-analyzer` periodicamente
- **Target:** LCP < 2.5s, FID < 100ms, CLS < 0.1

---

### 13. Segurança

- HTTPS obrigatório
- CSP headers configurados
- Rate limiting via middleware (Upstash)
- Validação de input com Zod
- Sanitização de dados sensíveis
- SQL injection prevenido via Prisma
- CSRF protection via NextAuth
- Secrets nunca no frontend (`NEXT_PUBLIC_` apenas para dados públicos)
