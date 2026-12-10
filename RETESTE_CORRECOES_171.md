# Reteste após correções — catálogo Mastria AI (171 exercícios)

**Branch:** `revisao-biomecanica-171-orientacoes`  
**Arquivo verificado:** `index.html`  
**SHA do arquivo:** `a53817551f26021598b3bd178f73b4acab3cca3d`  
**Data:** 10/12/2026

## Resultado da verificação estática

- Exercícios percorridos: **171/171**.
- Nomes únicos: **171/171**.
- Nomes duplicados: **0**.
- Fichas sem orientação respiratória explícita: **0**.
- Exercícios sem movimento atribuído (fallback neutro): **0**.
- IDs musculares referenciados ausentes do SVG: **0**.
- IDs musculares disponíveis no SVG: `m-shoulders, m-chest, m-back, m-core, m-iliopsoas, m-arms, m-glutes, m-quads, m-calves`.
- Os três blocos JavaScript clássicos foram compilados com sucesso; a função de pose do avatar 3D também compilou.
- Os sete movimentos novos agora possuem seletor CSS, keyframes e ramificação explícita na função de pose 3D: wall-y, leg-slide, supine-knee, hip-isometric, bridge-pause, heel-raise e chest-squeeze.

## Correções aplicadas nesta rodada

1. Acrescentada região muscular de ombros (`m-shoulders`) no SVG e região esquemática de flexores do quadril (`m-iliopsoas`).
2. Corrigidos os mapeamentos de elevação lateral, deslizamentos na parede, rotações externas e internas isométricas do ombro, rotação externa dinâmica do ombro, flexão isométrica do quadril, remada escapular com toalha, alcance diagonal sentado e marcha lateral.
3. Acrescentadas instruções respiratórias explícitas às fichas que estavam sem essa indicação.
4. Acrescentadas ramificações de pose 3D para os sete movimentos novos e para a rotação externa dinâmica do ombro.
5. Inseridos avisos nas instruções quando o avatar em pé não representa a posição real do exercício no solo ou o contato com a parede.

## Limites que continuam abertos

- Este é um **reteste estático do código e dos dados**. Não foi possível confirmar visualmente os 171 movimentos em navegador ou aparelho físico nesta etapa.
- O avatar 3D continua sendo uma figura em pé. Para movimentos deitados, como deslizamento de pernas, elevação supina de joelho e ponte, as animações são referências parciais e **não** reproduzem a postura no solo.
- O avatar também não representa o contato físico com a parede ou a resistência de uma faixa/almofada. A demonstração é orientativa e não substitui validação biomecânica presencial.
- A lista abaixo confirma que cada exercício recebeu um mapeamento e IDs musculares existentes; isso não é certificação clínica de que todos os músculos secundários estejam representados com precisão.

## Lista individual dos 171 exercícios

| Nº | Exercício | Movimento | Grupo muscular indicado | IDs de destaque | Triagem estática |
|---:|---|---|---|---|---|
| 1 | Agachamento com peso corporal | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 2 | Sentar e levantar da cadeira | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 3 | Ponte de quadril | bridge | Glúteos e posteriores da coxa | m-glutes, m-core | OK |
| 4 | Elevação de panturrilha | calf | Panturrilhas e músculos do tornozelo | m-calves | OK |
| 5 | Flexão na parede | push | Peitoral, deltoides e tríceps | m-chest, m-arms | OK |
| 6 | Remada com elástico | row | Costas e estabilizadores escapulares | m-back, m-arms | OK |
| 7 | Retração escapular suave | row | Costas e estabilizadores escapulares | m-back, m-arms | OK |
| 8 | Bird-dog | core | Abdômen e estabilizadores | m-core | OK |
| 9 | Dead bug | core | Abdômen e estabilizadores | m-core | OK |
| 10 | Caminhada leve | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 11 | Mobilidade torácica confortável | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 12 | Respiração diafragmática tranquila | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 13 | Agachamento com apoio | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 14 | Subida em degrau baixo | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 15 | Dobradiça de quadril com bastão | hinge | Glúteos e posteriores da coxa | m-glutes, m-quads | OK |
| 16 | Abdução de quadril em pé | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 17 | Extensão de quadril em pé | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 18 | Flexão de cotovelos com halteres | curl | Bíceps e braquial | m-arms | OK |
| 19 | Extensão de cotovelos com elástico | triceps | Tríceps | m-arms | OK |
| 20 | Elevação lateral leve | raise | Deltoide médio e estabilizadores escapulares | m-shoulders, m-arms | OK |
| 21 | Rotação externa com elástico leve | shoulder-rotation | Infraespinal, redondo menor e estabilizadores escapulares | m-shoulders, m-arms | OK |
| 22 | Deslizamento de braços na parede | wall-y | Serrátil anterior, trapézio inferior e deltoides | m-shoulders, m-back | OK |
| 23 | Prancha lateral com joelhos apoiados | core | Abdômen e estabilizadores | m-core | OK |
| 24 | Bird-dog com pausa | core | Abdômen e estabilizadores | m-core | OK |
| 25 | Mobilidade de tornozelo na parede | mobility | Músculos estabilizadores da articulação | m-quads, m-calves | OK |
| 26 | Rotação torácica deitado de lado | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 27 | Marcha estacionária com apoio | march | Flexores do quadril e abdômen | m-iliopsoas, m-core | OK |
| 28 | Puxada baixa com elástico | row | Costas e estabilizadores escapulares | m-back, m-arms | OK |
| 29 | Flexão inclinada em bancada firme | push | Peitoral, deltoides e tríceps | m-chest, m-arms | OK |
| 30 | Ponte de glúteos com pausa | bridge | Glúteos e posteriores da coxa | m-glutes, m-core | OK |
| 31 | Alongamento de peitoral na parede | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 32 | Mobilidade cervical suave | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 33 | Abdominal curto | core | Abdômen e estabilizadores | m-core | OK |
| 34 | Abdominal reverso curto | core | Abdômen e estabilizadores | m-core | OK |
| 35 | Prancha alta na parede | core | Abdômen e estabilizadores | m-core | OK |
| 36 | Prancha inclinada na bancada | core | Abdômen e estabilizadores | m-core | OK |
| 37 | Prancha com joelhos apoiados | core | Abdômen e estabilizadores | m-core | OK |
| 38 | Prancha lateral na parede | core | Abdômen e estabilizadores | m-core | OK |
| 39 | Marcha abdominal deitado | core | Abdômen e estabilizadores | m-core | OK |
| 40 | Toque alternado de calcanhar | core | Abdômen e estabilizadores | m-core | OK |
| 41 | Deslizamento de calcanhar | core | Abdômen e estabilizadores | m-core | OK |
| 42 | Dead bug alternado | core | Abdômen e estabilizadores | m-core | OK |
| 43 | Marcha supina para flexores do quadril | march | Flexores do quadril e abdômen | m-iliopsoas, m-core | OK |
| 44 | Marcha sentada para iliopsoas | march | Flexores do quadril e abdômen | m-iliopsoas, m-core | OK |
| 45 | Flexão de quadril em pé com apoio | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 46 | Flexão de quadril com faixa leve | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 47 | Isometria de flexão de quadril sentado | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 48 | Elevação alternada de joelho em pé | march | Flexores do quadril e abdômen | m-iliopsoas, m-core | OK |
| 49 | Passo à frente baixo | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 50 | Alongamento suave de flexores do quadril em pé | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 51 | Alongamento de flexores do quadril com apoio | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 52 | Flexão de quadril deitado de lado | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 53 | Abdução de quadril deitado de lado | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 54 | Clamshell sem faixa | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 55 | Clamshell com faixa leve | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 56 | Ponte de glúteos com pés elevados | bridge | Glúteos e posteriores da coxa | m-glutes, m-core | OK |
| 57 | Extensão de quadril em quatro apoios | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 58 | Abdução de quadril em quatro apoios | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 59 | Marcha lateral com faixa leve | walk | Glúteo médio, quadríceps e estabilizadores do quadril | m-glutes, m-quads | OK |
| 60 | Mobilidade de quadril em círculos pequenos | mobility | Músculos estabilizadores da articulação | m-quads, m-calves | OK |
| 61 | Abertura e fechamento de quadril em pé | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 62 | Alongamento de glúteo sentado | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 63 | Agachamento parcial na parede | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 64 | Agachamento até cadeira | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 65 | Agachamento sumô curto | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 66 | Afundo estático assistido | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 67 | Extensão de joelho sentado | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 68 | Flexão de joelho em pé | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 69 | Passada para trás assistida curta | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 70 | Subida em degrau com apoio | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 71 | Sentar e levantar com apoio de mãos | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 72 | Agachamento com apoio de mãos | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 73 | Elevação de panturrilha sentado | calf | Panturrilhas e músculos do tornozelo | m-calves | OK |
| 74 | Elevação de panturrilha com joelhos flexionados | calf | Panturrilhas e músculos do tornozelo | m-calves | OK |
| 75 | Dorsiflexão de tornozelo sentado | calf | Panturrilhas e músculos do tornozelo | m-calves | OK |
| 76 | Ponta do pé com faixa leve | calf | Panturrilhas e músculos do tornozelo | m-calves | OK |
| 77 | Inversão de tornozelo com faixa | calf | Panturrilhas e músculos do tornozelo | m-calves | OK |
| 78 | Eversão de tornozelo com faixa | calf | Panturrilhas e músculos do tornozelo | m-calves | OK |
| 79 | Equilíbrio bipodal com base reduzida | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 80 | Caminhada calcanhar-ponta assistida | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 81 | Mobilidade de tornozelo sentado | mobility | Músculos estabilizadores da articulação | m-quads, m-calves | OK |
| 82 | Alongamento de panturrilha na parede | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 83 | Flexão de parede com pegada neutra | push | Peitoral, deltoides e tríceps | m-chest, m-arms | OK |
| 84 | Pressão isométrica de mãos na parede | push | Peitoral, deltoides e tríceps | m-chest, m-arms | OK |
| 85 | Supino no chão sem carga | push | Peitoral, deltoides e tríceps | m-chest, m-arms | OK |
| 86 | Abertura de braços deitado sem carga | push | Peitoral, deltoides e tríceps | m-chest, m-arms | OK |
| 87 | Remada com faixa sentada | row | Costas e estabilizadores escapulares | m-back, m-arms | OK |
| 88 | Remada unilateral com apoio | row | Costas e estabilizadores escapulares | m-back, m-arms | OK |
| 89 | Retração escapular sentada | row | Costas e estabilizadores escapulares | m-back, m-arms | OK |
| 90 | Deslizamento escapular na parede | wall-y | Serrátil anterior, trapézio inferior e deltoides | m-shoulders, m-back | OK |
| 91 | Rotação externa isométrica na parede | shoulder-isometric | Manguito rotador e estabilizadores do ombro | m-shoulders, m-arms | OK |
| 92 | Rotação interna isométrica na parede | shoulder-isometric | Manguito rotador e estabilizadores do ombro | m-shoulders, m-arms | OK |
| 93 | Flexão de cotovelo isométrica | curl | Bíceps e braquial | m-arms | OK |
| 94 | Extensão de cotovelo isométrica | triceps | Tríceps | m-arms | OK |
| 95 | Rosca martelo com carga leve | curl | Bíceps e braquial | m-arms | OK |
| 96 | Extensão de tríceps com faixa leve | triceps | Tríceps | m-arms | OK |
| 97 | Pronação e supinação do antebraço | mobility | Músculos do antebraço e da mão | m-arms | OK |
| 98 | Flexão de punho sem carga | mobility | Músculos do antebraço e da mão | m-arms | OK |
| 99 | Extensão de punho sem carga | mobility | Músculos do antebraço e da mão | m-arms | OK |
| 100 | Abertura dos dedos com elástico leve | mobility | Músculos do antebraço e da mão | m-arms | OK |
| 101 | Aperto de toalha macia | mobility | Músculos do antebraço e da mão | m-arms | OK |
| 102 | Mobilidade de dedos e polegar | mobility | Músculos do antebraço e da mão | m-arms | OK |
| 103 | Mobilidade cervical de rotação curta | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 104 | Inclinação cervical lateral curta | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 105 | Retração cervical suave | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 106 | Mobilidade torácica sentado | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 107 | Extensão torácica na cadeira | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 108 | Gato-vaca em quatro apoios | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 109 | Postura da criança adaptada | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 110 | Rotação lombar supina curta | core | Abdômen e estabilizadores | m-core | OK |
| 111 | Inclinação pélvica em pé | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 112 | Rotação de tronco em pé curta | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 113 | Transferência de peso lateral | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 114 | Passo lateral curto | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 115 | Caminhada em oito entre marcas | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 116 | Marcha alternada com pausa e apoio | march | Flexores do quadril e abdômen | m-iliopsoas, m-core | OK |
| 117 | Marcha lateral com apoio | walk | Glúteo médio, quadríceps e estabilizadores do quadril | m-glutes, m-quads | OK |
| 118 | Passos alternados sobre marca baixa | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 119 | Toque alternado em alvo à frente | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 120 | Alcance diagonal sentado | raise | Deltoides, serrátil anterior e estabilizadores do tronco | m-shoulders, m-core | OK |
| 121 | Caminhada com mudança de direção ampla | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 122 | Equilíbrio com base semi-tandem assistido | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 123 | Caminhada leve com intervalos | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 124 | Bicicleta estacionária leve | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 125 | Dança livre de baixo impacto | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 126 | Respiração com expansão costal | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 127 | Alongamento posterior da coxa sentado | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 128 | Dorsiflexão ativa de tornozelo sentado | calf | Panturrilhas e músculos do tornozelo | m-calves | OK |
| 129 | Alongamento suave de peitoral na parede | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 130 | Elevação de braços em Y na parede | wall-y | Serrátil anterior, trapézio inferior e deltoides | m-shoulders, m-back | OK |
| 131 | Marcha sentada alternada | march | Flexores do quadril e abdômen | m-iliopsoas, m-core | OK |
| 132 | Mobilidade torácica em rotação deitado | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 133 | Pressão abdominal com expiração | core | Abdômen e estabilizadores | m-core | OK |
| 134 | Deslizamento alternado de pernas | leg-slide | Abdômen e flexores do quadril em controle | m-core, m-quads | OK |
| 135 | Flexão isométrica de quadril com toalha | hip-isometric | Iliopsoas e flexores do quadril | m-iliopsoas, m-core | OK |
| 136 | Elevação baixa de joelho em decúbito dorsal | supine-knee | Iliopsoas e estabilizadores abdominais | m-iliopsoas, m-core | OK |
| 137 | Extensão de quadril em pé com apoio bilateral | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 138 | Abdução isométrica de quadril sentado | hip-isometric | Glúteo médio e mínimo | m-glutes | OK |
| 139 | Ponte curta com pausa de 2 segundos | bridge-pause | Glúteo máximo e extensores do quadril | m-glutes, m-core | OK |
| 140 | Rotação externa de quadril sentado sem faixa | hip | Rotadores externos do quadril e glúteos | m-glutes | OK |
| 141 | Inclinação pélvica supina curta | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 142 | Transferência de peso em base confortável | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 143 | Prancha inclinada com toque alternado de ombro | core | Abdômen e estabilizadores | m-core | OK |
| 144 | Marcha em pé com pausa isométrica | march | Flexores do quadril e abdômen | m-iliopsoas, m-core | OK |
| 145 | Flexão de quadril sentado com pausa | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 146 | Abdução de quadril em pé com apoio | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 147 | Extensão de quadril em pé com joelho flexionado | hip | Glúteos e flexores do quadril | m-glutes, m-quads | OK |
| 148 | Mini agachamento com alcance frontal | squat | Quadríceps e glúteos | m-quads, m-glutes | OK |
| 149 | Elevação de calcanhares em pé com apoio | heel-raise | Gastrocnêmio e sóleo | m-calves | OK |
| 150 | Remada escapular com toalha sentado | row | Romboides, trapézio médio e estabilizadores escapulares | m-back, m-arms | OK |
| 151 | Rotação torácica sentado com braços cruzados | mobility | Músculos posturais conforme o gesto | m-core, m-back | OK |
| 152 | Equilíbrio com apoio e toque posterior do pé | walk | Membros inferiores e estabilizadores | m-quads, m-glutes, m-calves | OK |
| 153 | Elevação frontal curta com polegares para cima | raise | Deltoide anterior e estabilizadores escapulares | m-shoulders, m-arms | OK |
| 154 | Rotação externa de ombro com cotovelo apoiado | shoulder-rotation | Infraespinal, redondo menor e estabilizadores escapulares | m-shoulders, m-arms | OK |
| 155 | Deslizamento de braços em diagonal na parede | wall-y | Serrátil anterior, trapézio inferior e deltoides | m-shoulders, m-back | OK |
| 156 | Supino com elástico sentado | push | Peitoral, deltoides e tríceps | m-chest, m-arms | OK |
| 157 | Aperto de almofada à frente do peito | chest-squeeze | Peitoral maior e estabilizadores do ombro | m-chest, m-shoulders, m-arms | OK |
| 158 | Flexão inclinada na parede com pausa | push | Peitoral, deltoides e tríceps | m-chest, m-arms | OK |
| 159 | Remada alta baixa com elástico sentado | row | Costas e estabilizadores escapulares | m-back, m-arms | OK |
| 160 | Puxada diagonal com elástico leve | row | Costas e estabilizadores escapulares | m-back, m-arms | OK |
| 161 | Remada com apoio no encosto da cadeira | row | Costas e estabilizadores escapulares | m-back, m-arms | OK |
| 162 | Rosca direta com faixa elástica leve | curl | Bíceps e braquial | m-arms | OK |
| 163 | Rosca alternada sentada sem impulso | curl | Bíceps e braquial | m-arms | OK |
| 164 | Rosca isométrica contra a outra mão | curl | Bíceps e braquial | m-arms | OK |
| 165 | Rosca concentrada sentada | curl | Bíceps e braquial | m-arms | OK |
| 166 | Rosca martelo cruzada | curl | Bíceps e braquial | m-arms | OK |
| 167 | Rosca inversa com halteres leves | curl | Bíceps e braquial | m-arms | OK |
| 168 | Rosca unilateral com elástico sentado | curl | Bíceps e braquial | m-arms | OK |
| 169 | Rosca com costas apoiadas na parede | curl | Bíceps e braquial | m-arms | OK |
| 170 | Rosca supinada com pausa no meio | curl | Bíceps e braquial | m-arms | OK |
| 171 | Rosca alternada com descida lenta | curl | Bíceps e braquial | m-arms | OK |

## Segurança de publicação

Nenhuma alteração foi feita na branch principal `main`; nenhum merge, publicação ou deploy Vercel foi iniciado.
