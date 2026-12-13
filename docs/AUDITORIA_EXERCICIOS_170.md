# Auditoria editorial e estrutural — catálogo Mastria AI (170 exercícios)

**Branch de trabalho:** `auditoria-exercicios-170`  
**Base:** `main` do repositório `mastriamassoterapia/Mastria-ai`  
**Arquivo auditado:** `index.html`  
**Status:** rascunho isolado; não mesclado e não publicado.

## Escopo e critério

Foram conferidas as 170 fichas que compõem o catálogo final (32 registros principais + 138 complementares). A revisão documental verifica se o título corresponde ao movimento explicado, se a instrução descreve posição inicial e execução compatíveis, se há controle do retorno, dose/tempo e orientação respiratória, e se existem movimentos repetidos sob nomes diferentes.

Esta revisão é editorial e estática. Não equivale a avaliação clínica individual, observação presencial da execução, certificação anatômica por profissional habilitado nem teste visual de cada animação em aparelho real.

## Resultado estrutural desta versão

- Registros: **170/170**.
- Títulos únicos: **170/170**.
- Instruções completas distintas: **170/170**.
- Fichas sem orientação respiratória: **0**.
- Fichas sem indicação numérica de dose, repetição, ciclo ou duração: **0**.
- Duplicatas claras de movimento identificadas na comparação: **13 grupos**.
- Uma entrada redundante removida para manter o total solicitado de 170.
- As 13 entradas redundantes restantes foram substituídas por movimentos diferentes, com orientação própria.

A conferência automática foi feita sobre o bloco efetivamente gravado em `index.html`, não apenas sobre uma lista externa.

## Duplicatas corrigidas

A numeração abaixo corresponde à posição no catálogo original de 171 itens, antes da remoção do item 149. A lista final contém 170 itens e a sequência é compactada automaticamente.

| Item original | Repetição encontrada | Ação aplicada |
|---:|---|---|
| 149 | Elevação de calcanhares em pé com apoio repetia a elevação de panturrilha em pé (#4). | Removida; mantida a ficha #4. |
| 89 | Retração escapular sentada repetia a retração escapular suave (#7). | Substituída por Protração e retração escapular em quatro apoios. |
| 106 | Mobilidade torácica sentada repetia a rotação torácica sentada (#11). | Substituída por Alongamento de quadríceps em pé com apoio. |
| 128 | Dorsiflexão ativa sentada repetia a dorsiflexão de tornozelo sentado (#75). | Substituída por Elevação isolada do hálux sentado. |
| 129 | Alongamento de peitoral na parede repetia o alongamento de peitoral na parede (#31). | Substituída por Alongamento de grande dorsal sentado. |
| 132 | Rotação torácica deitado de lado repetia a rotação torácica deitado (#26). | Substituída por Extensão torácica em quatro apoios com mãos na nuca. |
| 134 | Deslizamento alternado de pernas repetia o deslizamento de calcanhar (#41). | Substituída por Abertura horizontal de braços com faixa leve. |
| 136 | Elevação baixa de joelho deitado repetia a marcha supina para flexores do quadril (#43). | Substituída por Elevação de perna estendida em decúbito dorsal. |
| 137 | Extensão de quadril em pé com apoio bilateral repetia a extensão de quadril em pé (#17). | Substituída por Adução de quadril deitado de lado. |
| 139 | Ponte curta com pausa repetia a ponte de glúteos com pausa (#30). | Substituída por Ponte de glúteos com compressão de almofada. |
| 144 | Marcha em pé com pausa repetia a elevação alternada de joelho em pé (#48). | Substituída por Equilíbrio unipodal assistido com alcance em três direções. |
| 145 | Flexão de quadril sentado com pausa repetia a marcha sentada para iliopsoas (#44). | Substituída por Abdução de quadril sentado com faixa leve. |
| 146 | Abdução de quadril em pé com apoio repetia a abdução de quadril em pé (#16). | Substituída por Abdução isométrica de quadril em pé contra a parede. |
| 151 | Rotação torácica sentado repetia a rotação torácica sentada (#11/#106). | Substituída por Rotação torácica em quatro apoios com mão na nuca. |

## Novas fichas introduzidas

1. Protração e retração escapular em quatro apoios.
2. Alongamento de quadríceps em pé com apoio.
3. Elevação isolada do hálux sentado.
4. Alongamento de grande dorsal sentado.
5. Extensão torácica em quatro apoios com mãos na nuca.
6. Abertura horizontal de braços com faixa leve.
7. Elevação de perna estendida em decúbito dorsal.
8. Adução de quadril deitado de lado.
9. Ponte de glúteos com compressão de almofada.
10. Equilíbrio unipodal assistido com alcance em três direções.
11. Abdução de quadril sentado com faixa leve.
12. Abdução isométrica de quadril em pé contra a parede.
13. Rotação torácica em quatro apoios com mão na nuca.

Os novos movimentos foram confrontados com os títulos encontrados no catálogo do Mastria AI e com os rascunhos e títulos planejados disponíveis no repositório do site. Não foram encontrados títulos idênticos para essas substituições; algumas variações de família muscular permanecem intencionais, desde que mudem posição, resistência, plano de movimento ou objetivo.

## Melhorias herdadas da revisão biomecânica anterior

A branch de revisão anterior já havia substituído 79 orientações genéricas repetidas e aprimorado outras 31 fichas curtas. Esta branch aproveita essas orientações individualizadas como base, mas não incorpora os demais arquivos daquela branch, que continha alterações independentes de pagamentos e Supabase fora do escopo desta auditoria.

## Pendências para aprovação final

- Validar anatomicamente os músculos primários/secundários de cada exercício com profissional habilitado. Os grupos exibidos no catálogo são categorias amplas e não equivalem a uma lista completa de músculos recrutados.
- Conferir se a classificação e o destaque muscular do avatar correspondem a cada novo movimento; o avatar esquemático não reproduz fielmente exercícios deitados, sentados, contato com parede ou resistência de faixa.
- Testar visualmente os 170 movimentos em navegador e iPhone/Safari.
- Executar a suíte automatizada em uma PR de rascunho e analisar os logs reais.

## Separação dos projetos

Este catálogo de 170 está no repositório **Mastria-ai**. Ele não deve ser confundido com o repositório do site institucional: na branch do site examinada, há 24 fichas em `src/content/exercises.ts`, 10 fichas adicionais em `app/exercicios/exercicios-adicionais.ts` e rascunhos numerados 061–170; os arquivos 001–060 não estão presentes nessa árvore. Portanto, a auditoria deste catálogo não significa que 170 exercícios já estejam integrados à biblioteca do site.

## Segurança de publicação

Nenhum merge, publicação no GitHub Pages ou deploy Vercel foi iniciado. Esta branch permanece isolada para revisão.