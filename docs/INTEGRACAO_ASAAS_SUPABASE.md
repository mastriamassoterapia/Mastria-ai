# Integração Mastria AI — Checkout Asaas + Supabase

**Estado:** implementação em desenvolvimento, ainda sem configuração de serviços externos e sem publicação.

## Fluxo preparado

1. A página própria Mastria coleta nome e e-mail, sem solicitar senha.
2. `POST /api/checkout/create` registra pedido pendente no Supabase e cria Checkout no Asaas.
3. O comprador é encaminhado ao endereço de pagamento retornado pelo Asaas.
4. `POST /api/webhooks/asaas` valida o header `asaas-access-token` e processa eventos de Checkout.
5. Somente `CHECKOUT_PAID` libera a matrícula. Eventos tardios de cancelamento/expiração não rebaixam pedido já pago.
6. O servidor procura uma conta existente no Supabase Auth ou envia convite para o e-mail comprador.
7. A apostila e o Professor Virtual consultam a tabela comum `mastria_knowledge`.
8. Endpoints privados verificam token de sessão e matrícula ativa.

## Arquivos principais

- `api/checkout/create.js`: criação do Checkout Asaas.
- `api/webhooks/asaas.js`: validação e processamento de webhook.
- `api/config.js`: expõe apenas URL e chave pública anon do Supabase.
- `api/student/access.js`: verificação de matrícula.
- `api/student/knowledge.js`: conteúdo autorizado da apostila.
- `api/chat.js`: exige sessão e matrícula; busca conteúdos relacionados à pergunta na mesma base editorial.
- `supabase/migrations/202612100001_mastria_acesso_compras.sql`: estrutura de tabelas e RLS.
- `supabase/migrations/202612100002_seed_exercicios.sql`: importa o catálogo atual de exercícios para a base comum.
- `test/asaas-supabase-scaffold.test.js`: verificações estáticas e de sintaxe.

## Conteúdo importado

A extração automatizada do catálogo atual do HTML identificou **162 registros de exercícios**, sem títulos duplicados após normalização. Um item estava aninhado incorretamente na lista e foi corrigido no carregamento do catálogo.

Há uma diferença em relação ao relatório anterior de 171 exercícios. Antes de considerar a biblioteca completa, é necessário reconciliar os 9 registros restantes e confirmar se pertencem a uma versão anterior ou se ainda precisam ser recuperados.

A migração de conteúdo é idempotente e publica os exercícios importados na base central. O mesmo conteúdo alimenta a apostila e serve como contexto do Professor Virtual.

## Variáveis de ambiente do servidor

Configure somente no ambiente de hospedagem, nunca no HTML, no Git ou neste chat:

- `APP_BASE_URL`: URL base do aplicativo.
- `SUPABASE_URL`: URL do projeto Supabase.
- `SUPABASE_ANON_KEY`: chave pública anon.
- `SUPABASE_SERVICE_ROLE_KEY`: chave secreta service-role.
- `ASAAS_API_KEY`: chave da API Asaas Sandbox.
- `ASAAS_WEBHOOK_TOKEN`: token aleatório de webhook, com pelo menos 32 caracteres.
- `ASAAS_ENVIRONMENT=sandbox`: mantém a integração em Sandbox.
- `MASTRIA_PRODUCT_PRICE`: preço em reais com ponto decimal, por exemplo `197.00`.
- `OPENAI_API_KEY`: chave de IA já utilizada pelo Professor Virtual.

## Configuração Supabase

1. Criar o projeto Supabase.
2. Executar primeiro a migração `202612100001_mastria_acesso_compras.sql`.
3. Executar em seguida `202612100002_seed_exercicios.sql`.
4. Configurar Auth > URL Configuration para o domínio de desenvolvimento.
5. Configurar SMTP confiável e testar o fluxo de convite e recuperação de senha.
6. Conceder papel administrativo apenas a contas administrativas verificadas, via Supabase Auth app_metadata.

A chave service-role deve permanecer exclusivamente no servidor.

## Webhook Asaas

URL prevista: `https://SEU-DOMINIO/api/webhooks/asaas`.

Configurar o token de autenticação igual ao valor de `ASAAS_WEBHOOK_TOKEN`. O endpoint espera o header `asaas-access-token`.

Eventos de Checkout usados: `CHECKOUT_CREATED`, `CHECKOUT_PAID`, `CHECKOUT_CANCELED`, `CHECKOUT_EXPIRED`.

## Limitações e validações ainda pendentes

- Nenhum projeto Supabase ou credencial externa foi provisionado nesta etapa.
- Não foi feita compra real nem teste integrado no Sandbox Asaas.
- O convite e a recuperação de senha dependem da configuração de SMTP e URL de retorno do Supabase.
- A área da apostila está preparada, mas só exibirá conteúdo depois que as migrações forem executadas no projeto Supabase.
- A integração ainda precisa de rotina formal para estorno, chargeback, reembolso e reconciliação de pagamentos.
- O formulário público de compra precisa de proteção contra abuso (rate limit e/ou CAPTCHA) antes de produção.
- O papel de administrador precisa ser atribuído e testado no Supabase.
- A validação automatizada deve ser executada no GitHub Actions ou em ambiente Node 22 antes de qualquer implantação.
- A página continua em desenvolvimento e não foi validada visualmente em navegador real.
- Não publicar no Vercel nem fazer merge sem autorização expressa.

## Política de senha

A senha não é enviada ao Asaas nem armazenada pela Mastria. Depois da confirmação de pagamento, o Supabase envia convite seguro para o aluno definir sua senha.

## Segurança e isolamento

- O aluno consulta somente suas próprias matrículas e registros.
- O conteúdo editorial é compartilhado como material didático; dados pessoais e evolução são isolados por usuário.
- A IA só atende sessões autenticadas com matrícula ativa.
- Chaves secretas nunca devem ser inseridas no frontend.
