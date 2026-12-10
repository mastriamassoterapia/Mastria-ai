# Mastria AI

Aplicativo em português para registro de treinos, check-in, biblioteca educativa de exercícios, câmera e assistente de inteligência artificial.

## Desenvolvimento e publicação

O projeto mantém a interface em `index.html`. A função segura de IA está em `api/chat.js` e requer uma plataforma que execute funções de servidor, como a Vercel. A publicação estática pelo GitHub Pages, sozinha, não executa essa função.

1. Importe este repositório na Vercel.
2. Em **Configurações do projeto → Variáveis de ambiente**, crie `OPENAI_API_KEY` com sua chave secreta da API.
3. Opcionalmente, configure `OPENAI_MODEL` (padrão: `gpt-5.5`).
4. Publique novamente o projeto.
5. Abra o aplicativo e envie uma pergunta na área Assistente.

**Segurança:** nunca coloque a chave da API em `index.html`, em arquivos públicos ou no repositório. A chave deve existir somente como variável secreta do servidor. O endpoint limita as mensagens a 2.000 caracteres e solicita respostas sem armazenamento (`store: false`). O uso da API pode gerar custos na conta do provedor.

## Câmera

A câmera requer HTTPS e autorização explícita do usuário. O rastreamento corporal atual é experimental e não representa avaliação clínica. O vídeo não é gravado pelo aplicativo.

## Exercícios

O catálogo atual contém 162 registros educativos identificados no código (32 iniciais e 130 adicionais). O conteúdo está sendo migrado para a base central Supabase para alimentar a apostila digital e o Professor Virtual. O relatório anterior mencionava 171 registros; os 9 itens de diferença ainda precisam ser reconciliados. O catálogo não constitui prescrição de reabilitação ou substitui avaliação individual.

## Testes

Execute `npm test` para verificar estrutura, sintaxe dos scripts, biblioteca e validações.


## Venda, login e apostila Mastria

A integração em desenvolvimento usa uma página de venda própria com Checkout Asaas e Supabase Auth/Database. A liberação do aluno depende do webhook autenticado do Asaas e do evento `CHECKOUT_PAID`. A apostila e o Professor Virtual consultam a mesma tabela editorial `mastria_knowledge`.

Consulte `docs/INTEGRACAO_ASAAS_SUPABASE.md` antes de configurar serviços externos. As migrações SQL devem ser executadas na ordem indicada. Nenhuma chave secreta deve ser gravada no HTML ou no Git.

**Importante:** a integração ainda não foi conectada a contas reais, não foi testada no Sandbox e não está pronta para produção. Não realizar deploy ou merge sem autorização expressa.
