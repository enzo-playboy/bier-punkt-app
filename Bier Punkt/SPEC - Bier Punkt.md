## SPEC de Produto — Bier Punkt

**Versão:** 1.0 | **Data:** 04/06/2026

---

### 1. Catálogo de Produtos

#### 1.1 Listagem de Produtos
- Grid responsivo (3-4 colunas desktop, 2 mobile)
- Cards com: imagem, nome, preço, avaliação (estrelas), botão "Adicionar ao carrinho"
- Ordenação: relevância, preço (menor/maior), mais vendidos, novos
- Paginação ou scroll infinito

#### 1.2 Filtros
- **Categoria:** Maltes, Lúpulos, Leveduras, Equipamentos, Insumos Gerais, Tratamento de Água, Kits de Receitas
- **Faixa de preço:** Slider ou inputs
- **Marca/Fornecedor**
- **Estilo de cerveja:** IPA, Stout, Weiss, Lager, Pilsner, etc.
- **Avaliação:** 4+ estrelas
- Filtros combináveis, com opção de limpar todos

#### 1.3 Busca
- Campo de busca no header, sempre visível
- Autocomplete com sugestões (produtos, categorias, receitas)
- Página de resultados com filtros
- Busca por sinônimos (ex: "lupulo" = "lúpulo")

#### 1.4 Página de Detalhe do Produto
- Galeria de fotos (zoom ao clicar)
- Nome, preço, descrição detalhada
- Informações técnicas (pesado para, IBU, ABV estimado, etc.)
- Disponibilidade / Estoque
- Quantidade + botão "Adicionar ao carrinho"
- Avaliações e comentários de clientes
- Produtos relacionados ("Quem também comprou")
- Breadcrumb de navegação

#### 1.5 Categorias Detalhadas

| Categoria | Subcategorias |
|---|---|
| **Maltes** | Nacionais, Importados, Especiais, Extratos |
| **Lúpulos** | Em flor, Pellets (T90), Variedades (Americanos, Alemães) |
| **Leveduras** | Secas, Líquidas (por estilo) |
| **Equipamentos** | Panelas, Fermentadores, Medição, Moedores |
| **Insumos Gerais** | Especiarias, Clarificantes, Açúcares, Sais |
| **Tratamento de Água** | Filtros, Acidificantes, Nutrientes |
| **Kits de Receitas** | IPA, Stout, Weiss, Pilsner, etc. |

---

### 2. Carrinho

- Ícone do carrinho no header com contagem de itens
- Sidebar ou página dedicada
- Lista de itens com: foto, nome, preço unitário, quantidade (±), subtotal
- Remover item (com confirmação)
- Campo para cupom de desconto + botão "Aplicar"
- Resumo: subtotal, frete estimado, desconto, **total**
- Botão "Finalizar compra"

---

### 3. Checkout

#### 3.1 Etapa 1: Endereço de Entrega
- Formulário completo (CEP, rua, número, complemento, bairro, cidade, estado)
- Autocompletar por CEP (ViaCEP)
- Salvar endereço na conta do usuário
- Selecionar endereço salvo (se tiver)

#### 3.2 Etapa 2: Forma de Pagamento
- **PIX:** QR Code instantâneo + cópia e cola
- **Cartão de crédito:** Bandeiras aceitas, parcelamento (até 6x sem juros)
- **Boleto bancário:** Vencimento 3 dias úteis

#### 3.3 Etapa 3: Revisão e Confirmação
- Resumo do pedido: itens, endereço, pagamento, totais
- Botão "Confirmar pedido"
- Redirecionamento para confirmação de sucesso
- E-mail de confirmação automático

---

### 4. Área do Usuário

#### 4.1 Cadastro / Login
- **Cadastro:** Nome, e-mail, senha, CPF/CNPJ (opcional)
- **Login:** E-mail + senha OU Google OAuth
- Recuperação de senha por e-mail

#### 4.2 Perfil
- Dados pessoais (nome, e-mail, telefone, CPF/CNPJ)
- Alterar senha

#### 4.3 Pedidos
- Lista de pedidos (status: pendente, pago, enviado, entregue, cancelado)
- Detalhe de cada pedido
- Rastreamento de entrega (quando aplicável)

#### 4.4 Endereços
- Cadastro de múltiplos endereços
- Editar / remover endereço
- Definir endereço padrão

#### 4.5 Lista de Desejos
- Adicionar/remover produtos
- Mover para o carrinho

---

### 5. Delivery de Chopp

#### 5.1 Seleção de Origem
- Lista de bares/cervejarias parceiras (ou própria)
- Filtro por região/bairro

#### 5.2 Agendamento
- Calendário com disponibilidade
- Seleção de data e faixa de horário
- Confirmação do agendamento

#### 5.3 Acompanhamento
- Status em tempo real: Confirmado → Em preparação → Saiu para entrega → Entregue
- Notificações por e-mail/WhatsApp

---

### 6. Blog / Receitas

#### 6.1 Listagem
- Cards com: imagem, título, estilo da cerveja, tempo de preparo
- Filtro por estilo, dificuldade, tempo
- Busca por texto

#### 6.2 Detalhe da Receita
- Título, imagem, descrição
- Informações: estilo, volume, ABV estimado, IBU, dificuldade
- Lista de insumos com **links diretos para o catálogo**
- Botão "Comprar todos os insumos" (adiciona ao carrinho)
- Modo de preparo passo a passo

---

### 7. Painel Admin

#### 7.1 Dashboard
- Resumo de vendas (hoje, semana, mês)
- Pedidos pendentes
- Produtos com estoque baixo

#### 7.2 Gestão de Produtos
- CRUD completo
- Upload de fotos
- Gestão de categorias e tags
- Controle de estoque

#### 7.3 Gestão de Pedidos
- Lista de pedidos com filtros (status, data, cliente)
- Atualização de status
- Detalhe do pedido

#### 7.4 Relatórios
- Vendas por período
- Produtos mais vendidos
- Ticket médio

---

### 8. Notificações

- **E-mail:** Confirmação de pedido, atualização de status, entrega
- **WhatsApp:** (futuro) Notificações de promoção
- **In-app:** Novidades, promoções, mudança de status do pedido

---

### 9. SEO e Performance

- Meta tags dinâmicas (título, descrição, OG tags)
- URLs amigáveis (/produtos/cerveja-ipa)
- Sitemap XML
- Schema.org para produtos (preço, disponibilidade, avaliações)
- Imens otimizadas (WebP, lazy loading)
- Core Web Vitals > 90
