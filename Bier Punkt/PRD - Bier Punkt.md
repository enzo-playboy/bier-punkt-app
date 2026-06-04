### **Visão geral do projeto**

---

**Produto:** Bier Punkt — E-commerce de insumos cervejeiros + Delivery de Chopp

**Última atualização:** 04/06/2026

**Elaborado por:** [Seu nome]

**Versão:** 1.0

**Data de criação:** 04/06/2026

---

### **Objetivo**

---

> *O que você está tentando construir e por quê?*

Reconstruir a plataforma de e-commerce da **Bier Punkt** para venda de insumos, equipamentos e acessórios para cervejeiros caseiros e microcervejarias, integrando também o serviço de **delivery de chopp** e a presença da cervejaria (bar + produção artesanal).

**Problema que resolve:**
- A loja atual não converte bem e tem UX defasada
- Falta de experiência mobile otimizada
- Necessidade de integrar delivery de chopp como diferencial competitivo

**Alinhamento com metas:**
- Aumentar vendas online em 40% em 6 meses
- Consolidar a Bier Punkt como referência em insumos cervejeiros no região
- Expandir base de clientes via canal digital

---

### **Personas do usuário**

---

> *Para quem você está desenvolvendo isso?*

#### Persona 1: Homebrewer (Hobby)
- **Nome:** Carlos, 32 anos
- **Perfil:** Cervejeiro caseiro, busca insumos de qualidade
- **Orçamento:** R$ 200–500/mês
- **Necessidades:** Receitas fáceis, kits prontos, entregas rápidas
- **Frustrações:** Lojas com catálogo confuso, frete caro, pouca informação técnica
- **Canal principal:** Instagram, WhatsApp, busca Google

#### Persona 2: Cervejeiro Profissional
- **Nome:** Mariana, 45 anos
- **Perfil:** Dona de microcervejaria, compra em volume
- **Orçamento:** R$ 2.000–10.000/mês
- **Necessidades:** Preços competitivos, compra recorrente, suporte técnico
- **Frustrações:** Falta de atendimento B2B, prazos de entrega longos
- **Canal principal:** Indicação, busca B2B, contato direto

---

### **Métricas de sucesso / KPIs**

---

> *Como vamos medir o sucesso?*

- [ ] Taxa de conversão > 2%
- [ ] Ticket médio > R$ 180
- [ ] NPS > 70
- [ ] Taxa de retenção de clientes > 30% (em 90 dias)
- [ ] Tempo médio de carregamento < 2s
- [ ] Pedidos via mobile > 60% do total
- [ ] Churn mensal < 5%

---

### **Principais recursos / Requisitos**

---

> *O que exatamente precisa ser desenvolvido?*

#### 🛒 Módulo de Catálogo
- Listagem de produtos com filtros (categoria, preço, marca, estilo)
- Página de detalhe do produto com fotos, descrição, avaliações
- Busca full-text com sugestões automáticas
- Categorias: Maltes, Lúpulos, Leveduras, Equipamentos, Insumos Gerais, Tratamento de Água, Kits de Receitas

#### 🧺 Carrinho e Checkout
- Adicionar/remover itens, alterar quantidades
- Aplicação de cupons de desconto
- Estimativa de frete por CEP
- Checkout com opções: PIX, cartão de crédito, boleto
- Confirmação de pedido por e-mail

#### 👤 Área do Usuário
- Cadastro e login (Google + e-mail/senha)
- Perfil, histórico de pedidos, endereços salvos
- Lista de desejos

#### 🚚 Delivery de Chopp
- Seleção de bar/cervejaria para entrega
- Agendamento de horário
- Acompanhamento do pedido em tempo real

#### 📝 Blog / Receitas
- Listagem de receitas por estilo de cerveja
- Detalhe da receita com lista de insumos linkados ao catálogo
- Conteúdo educativo sobre brewing

#### ⚙️ Admin
- CRUD de produtos, categorias, pedidos
- Relatórios básicos de vendas
- Gestão de estoque

---

### **Histórias de usuário**

---

> *Escritas da perspectiva do usuário.*

1. **Como** homebrewer, **quero** buscar produtos por estilo de cerveja, **para** encontrar rapidamente os insumos que preciso para minha próxima receita.

2. **Como** cervejeiro profissional, **quero** comprar em volume com preços diferenciados, **para** abastecer minha microcervejaria com economia.

3. **Como** usuário, **quero** adicionar produtos ao carrinho e estimar o frete antes do checkout, **para** saber o custo total antes de comprar.

4. **Como** usuário, **quero** pagar com PIX, **para** ter uma compra rápida e com desconto.

5. **Como** usuário, **quero** salvar meu endereço e ver meu histórico de pedidos, **para** facilitar compras recorrentes.

6. **Como** bars/restaurantes, **quero** agendar entrega de chopp, **para** garantir estoque para o fim de semana.

7. **Como** homebrewer, **quero** acessar receitas com insumos linkados ao catálogo, **para** comprar tudo de uma vez com um clique.

8. **Como** usuário, **quero** receber notificações sobre promoções e novidades, **para** não perder ofertas relevantes.

9. **Como** admin, **quero** gerenciar pedidos e estoque facilmente, **para** manter a operação eficiente.

10. **Como** usuário, **quero** avaliar e comentar sobre produtos comprados, **para** ajudar outros cervejeiros na decisão de compra.

---

### **UX e Design**

---

> *Inclua quaisquer restrições de design ou diretrizes da marca.*

- **Wireframes e maquetes:** Gerados via **Kimi**
- **Mobile-first:** Experiência optimizada para dispositivos móveis
- **Identidade visual:** Tons de dourado, marrom e creme — remetendo à cerveja artesanal
- **Tipografia:** Fonte principal robusta (ex: Inter ou Poppins), fonte de destaque para títulos
- **Navegação:** Menu superior com categorias claras, busca prominente
- **Performance:** Lazy loading de imagens, otimização SEO

---

### **Escopo do trabalho**

---

> *O que está dentro do escopo e o que está fora?*

#### ✅ Incluído no escopo:
- Catálogo de produtos completo com filtros e busca
- Carrinho e checkout funcional
- Cadastro de usuários e login (Google + e-mail)
- Área do usuário (perfil, pedidos, endereços)
- Delivery de chopp (seleção, agendamento)
- Blog/receitas com links ao catálogo
- Painel admin básico
- Integração com gateway de pagamento
- Cálculo de frete
- Layout responsivo (mobile-first)

#### ❌ Fora do escopo (por enquanto):
- App mobile nativo
- Marketplace (vendedores de terceiros)
- Sistema de assinatura/recorrência
- Chat em tempo real com atendente
- Gamificação
- Integração com ERPs externos
- Multi-idioma

---

### **Requisitos técnicos**

---

> *Para a equipe de engenharia*

| Componente | Tecnologia |
|---|---|
| Frontend | Next.js 14+ (App Router) + TypeScript |
| Estilo | Tailwind CSS + shadcn/ui |
| Backend | Next.js API Routes + Prisma ORM |
| Banco de dados | PostgreSQL (Supabase ou Neon) |
| Autenticação | NextAuth.js (Google + credentials) |
| Pagamento | Mercado Pago (PIX + cartão) ou Stripe |
| Frete | Melhor Envio API ou ViaCEP |
| Armazenamento | Cloudinary ou AWS S3 |
| Cache | Redis (Upstash) |
| Deploy | Vercel (frontend) + Railway/Neon (DB) |
| Analytics | Google Analytics 4 |
| SEO | SSR/SSG para páginas de produto e blog |

---

### **Dependências**

---

> *O que precisa acontecer antes que isso possa ser construído?*

- [ ] Definição final da identidade visual (brand book)
- [ ] Fotos profissionais dos produtos
- [ ] Conta ativa no gateway de pagamento (Mercado Pago/Stripe)
- [ ] Definição das regras de frete e parceria com transportadora
- [ ] Layout final aprovado via Kimi (wireframes/maquetes)
- [ ] Definição do nome de domínio e hospedagem

---

### **Cronograma**

---

> *Datas e fases importantes*

| Marcos | Data estimada | Notas |
|---|---|---|
| Início do projeto | 09/06/2026 | Kickoff |
| Conclusão da Discovery | 16/06/2026 | Pesquisa, personas, escopo |
| Design finalizado (Kimi) | 30/06/2026 | Wireframes + maquetes aprovados |
| Início do desenvolvimento | 01/07/2026 | Sprint 1 |
| Versão beta interna | 15/08/2026 | Testes com equipe |
| Lançamento público | 01/09/2026 | Go-live |

---

### **Questões em aberto / Riscos**

---

- **Risco 1:** Escopo creep — mitigar com MVP bem definido
- **Risco 2:** Dependência de fotos de produtos — agendar sessão fotográfica
- **Risco 3:** Performance com catálogo grande — planejar indexação e cache
- **Risco 4:** Integração com gateway de pagamento — testar cedo no protótipo
- **Questão:** O delivery de chopp será apenas para a região ou entrega ampla?
- **Questão:** Haverá programa de fidelidade?

---

### **Documentos de apoio**

---

- Análise competitiva: [Link para pesquisa]
- Wireframes (Kimi): [Link para arquivos]
- Brand book: [Link para identidade visual]
- Especificação técnica: [[SPEC - Bier Punkt]]
- Design de software: [[SDD - Bier Punkt]]
