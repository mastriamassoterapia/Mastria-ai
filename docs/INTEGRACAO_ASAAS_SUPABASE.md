# Integração Mastria AI — Asaas + Supabase

Esta implementação está em desenvolvimento e não deve ser publicada até concluir a configuração e os testes em Sandbox.

## Fluxo implementado no servidor

1. `POST /api/checkout/create` recebe nome, e-mail e produto.
2. O servidor registra o pedido pendente no Supabase.
3. O servidor cria um Checkout no Asaas Sandbox (ou produção somente quando explicitamente configurado).
4. O cliente é redirecionado para o link retornado pelo Asaas.
5. `POST /api/webhooks/asaas` valida o header `asaas-access-token`.
6. Somente `CHECKOUT_PAID` muda o pedido para pago e inicia o convite de acesso ao Supabase Auth.
7. Eventos duplicados são identificados pelo ID do evento.

## Variáveis de ambiente necessárias

Configure somente no ambiente de servidor, nunca no HTML ou no Git:

- `APP_BASE_URL`: URL base do app.
- `SUPABASE_URL`: URL do projeto Supabase.
- `SUPABASE_SERVICE_ROLE_KEY`: chave secreta service-role.
- `ASAAS_API_KEY`: chave de API do Asaas Sandbox.
- `ASAAS_WEBHOOK_TOKEN`: token aleatório com pelo menos 32 caracteres, igual ao configurado no webhook Asaas.
- `ASAAS_ENVIRONMENT=sandbox`: mantém o checkout no Sandbox.
- `MASTRIA_PRODUCT_PRICE`: preço do produto em reais, por exemplo `197.00`.

Não compartilhe essas chaves no chat, em issues ou em commits.

## Preparação do Supabase

1. Crie um projeto Supabase.
2. Execute o SQL de `supabase/migrations/202612100001_mastria_acesso_compras.sql` no SQL Editor.
3. Configure Auth > URL Configuration com a URL de retorno do app.
4. Habilite confirmação de e-mail e configure SMTP confiável antes de liberar convites.
5. Configure as variáveis de ambiente no provedor de funções.
6. O service-role key deve permanecer exclusivamente no servidor.

## Configuração do Webhook Asaas

Crie um webhook apontando para:

`https://SEU-DOMINIO/api/webhooks/asaas`

Eventos: `CHECKOUT_CREATED`, `CHECKOUT_PAID`, `CHECKOUT_CANCELED`, `CHECKOUT_EXPIRED`.

Use um authToken com no mínimo 32 caracteres e configure o mesmo valor em `ASAAS_WEBHOOK_TOKEN`. O Asaas envia esse valor no header `asaas-access-token`.

## Limitações ainda abertas — não considerar pronto para produção

- O frontend ainda precisa de tela de venda, autenticação, recuperação de senha, área de aluno e bloqueio visual/funcional das seções privadas.
- O endpoint de criação precisa de proteção contra abuso (rate limit/CAPTCHA) antes de ficar público.
- O convite Supabase deve ser testado com SMTP configurado; compradores que já possuem conta precisam de fluxo de vinculação/reenvio de acesso.
- A confirmação de acesso precisa de rotina de reconciliação e tratamento de estorno/reembolso antes da operação comercial.
- O conteúdo da apostila ainda precisa ser migrado para `mastria_knowledge`; a tabela já está preparada, mas não foi populada.
- O endpoint de IA ainda não exige JWT nem verifica entitlement. Não liberar conteúdo pago até implementar essa autorização.
- O webhook recebe e persiste eventos de checkout, mas o processo de provisionamento de usuário/convite precisa de teste integrado no Sandbox e endurecimento para retries.
- Não publicar no Vercel sem autorização expressa.

## Regras de acesso

A senha não é capturada no formulário de compra nem armazenada pela Mastria. Após a confirmação do pagamento, o Supabase envia um convite para o comprador definir sua própria senha em ambiente seguro. Isso evita trafegar senha em webhook ou checkout de terceiros.

A mesma base de conhecimento deve alimentar apostila e Professor Virtual; registros individuais do aluno permanecem separados e protegidos por RLS.
