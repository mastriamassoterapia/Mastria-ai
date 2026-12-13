# Auditoria editorial e estrutural — catálogo Mastria AI (170 exercícios)

**Branch de trabalho:** `auditoria-exercicios-170`  
**Base:** `main` do repositório `mastriamassoterapia/Mastria-ai`  
**Arquivo auditado:** `index.html`  
**Status:** rascunho isolado; não mesclado e não publicado.

## Escopo e critério

Foram conferidas as 170 fichas finais do catálogo (32 registros principais + 138 complementares). A revisão documental verifica se o título corresponde ao movimento explicado, se a instrução descreve posição inicial e execução compatíveis, se há controle do retorno, dose/tempo e orientação respiratória, e se existem movimentos repetidos sob nomes diferentes.

Esta revisão é editorial e estática. Não equivale a avaliação clínica individual, observação presencial da execução, certificação anatômica por profissional habilitado nem teste visual de cada animação em aparelho real.

## Resultado estrutural da versão atual

- Registros: **170/170**.
- Títulos únicos: **170/170**.
- Instruções completas distintas: **170/170**.
- Fichas sem orientação respiratória explícita: **0**.
- Fichas sem dose, repetição, ciclo ou duração numérica: **0**.
- Exercícios sem família de movimento específica (fallback neutro do avatar): **0**.
- Testes automatizados: **24/24 aprovados** na execução GitHub Actions `49141486733`.
- Grupos de duplicidade semântica corrigidos: **20**.
- Uma entrada redundante removida para fechar o catálogo em 170.
- As demais duplicatas identificadas foram substituídas por exercícios com movimento, posição ou objetivo diferentes.

A conferência automática foi feita sobre o bloco efetivamente gravado em `index.html`, não apenas sobre uma lista externa.

## Duplicatas corrigidas

A numeração abaixo corresponde à posição final no catálogo, exceto quando indicada como posição original removida.

| Posição | Repetição identificada | Correção aplicada |
|---:|---|---|
| Original #149 | Elevação de calcanhares em pé com apoio repetia a elevação de panturrilha em pé (#4). | Removida; mantida a ficha #4. |
| #89 | Retração escapular sentada repetia retração escapular suave (#7). | Protração e retração escapular em quatro apoios. |
| #106 | Mobilidade torácica sentada repetia a rotação torácica sentada (#11). | Alongamento de quadríceps em pé com apoio. |
| #128 | Dorsiflexão ativa sentada repetia dorsiflexão de tornozelo sentado (#75). | Elevação isolada do hálux sentado. |
| #129 | Alongamento suave de peitoral na parede repetia o alongamento de peitoral na parede (#31). | Alongamento de grande dorsal sentado. |
| #132 | Rotação torácica deitado de lado repetia a rotação torácica deitado (#26). | Extensão torácica em quatro apoios com mãos na nuca. |
| #134 | Deslizamento alternado de pernas repetia o deslizamento de calcanhar (#41). | Abertura horizontal de braços com faixa leve. |
| #136 | Elevação baixa de joelho em decúbito dorsal repetia a marcha supina para flexores do quadril (#43). | Elevação de perna estendida em decúbito dorsal. |
| #137 | Extensão de quadril em pé com apoio bilateral repetia extensão de quadril em pé (#17). | Adução de quadril deitado de lado. |
| #139 | Ponte curta com pausa repetia ponte de glúteos com pausa (#30). | Ponte de glúteos com compressão de almofada. |
| #144 | Marcha em pé com pausa repetia elevação alternada de joelho em pé (#48). | Equilíbrio unipodal assistido com alcance em três direções. |
| #145 | Flexão de quadril sentado com pausa repetia marcha sentada para iliopsoas (#44). | Abdução de quadril sentado com faixa leve. |
| #150 (antigo #151) | Rotação torácica sentada repetia a rotação torácica sentada (#11). | Rotação torácica em quatro apoios com mão na nuca. |
| #70 | Subida em degrau com apoio repetia subida em degrau baixo (#14). | Elevação do antepé em pé com apoio. |
| #71 | Sentar e levantar com apoio de mãos repetia sentar e levantar da cadeira (#2). | Extensão isométrica de joelho sentado com toalha. |
| #72 | Agachamento com apoio de mãos repetia agachamento com apoio (#13). | Extensão de quadril em decúbito lateral com joelho estendido. |
| #93 | Flexão de cotovelo isométrica repetia rosca isométrica contra a outra mão (#163). | Extensão isométrica de punho contra a outra mão. |
| #135 | Flexão isométrica de quadril com toalha repetia isometria de flexão de quadril sentado (#47). | Extensão isométrica de quadril em pé com apoio. |
| #151 | Equilíbrio unipodal assistido com flexão curta do joelho repetia o apoio unipodal assistido (#122). | Equilíbrio tandem com rotação de cabeça. |
| #156 | Aperto de almofada à frente do peito repetia a pressão isométrica de mãos na parede (#84). | Flexão de braços no solo com joelhos apoiados. |
| #157 | Flexão inclinada na parede com pausa repetia flexão na parede (#5). | Flexão de ombro com bastão em decúbito dorsal. |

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
12. Rotação torácica em quatro apoios com mão na nuca.
13. Elevação do antepé em pé com apoio.
14. Extensão isométrica de joelho sentado com toalha.
15. Extensão de quadril em decúbito lateral com joelho estendido.
16. Extensão isométrica de punho contra a outra mão.
17. Extensão isométrica de quadril em pé com apoio.
18. Equilíbrio tandem com rotação de cabeça.
19. Flexão de braços no solo com joelhos apoiados.
20. Flexão de ombro com bastão em decúbito dorsal.

## Melhorias herdadas da revisão biomecânica anterior

A revisão anterior do catálogo havia substituído 79 orientações genéricas repetidas e aprimorado outras 31 fichas curtas. Esta branch aproveita essas instruções individualizadas como base, mas não incorpora os demais arquivos daquela branch, que continha alterações independentes de pagamentos e Supabase fora do escopo desta auditoria.

## Pendências para aprovação final

- Validar músculos primários e secundários de cada exercício com profissional habilitado. Os grupos exibidos no catálogo são categorias amplas e não equivalem a uma lista completa de músculos recrutados.
- Conferir se a classificação e o destaque muscular do avatar correspondem a cada movimento; o avatar esquemático não reproduz fielmente exercícios deitados, sentados, contato com parede ou resistência de faixa.
- Testar visualmente os 170 movimentos em navegador e iPhone/Safari.
- Executar a suíte automatizada em PR de rascunho e analisar os logs reais.

## Separação dos projetos

Este catálogo de 170 está no repositório **Mastria-ai**. Ele não deve ser confundido com o repositório do site institucional: na branch do site examinada, há 24 fichas em `src/content/exercises.ts`, 10 fichas adicionais em `app/exercicios/exercicios-adicionais.ts` e rascunhos numerados 061–170; os arquivos 001–060 não estão presentes nessa árvore. Portanto, a auditoria deste catálogo não significa que 170 exercícios já estejam integrados à biblioteca do site.

## Segurança de publicação

Nenhum merge, publicação no GitHub Pages ou deploy Vercel foi iniciado. A PR #5 permanece em rascunho e esta branch continua isolada para revisão.