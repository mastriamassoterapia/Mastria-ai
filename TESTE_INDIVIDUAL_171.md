# Teste individual do catálogo — Mastria AI

**Branch:** `revisao-biomecanica-171-orientacoes`  
**Arquivo testado:** `index.html`  
**SHA testado:** `51b924d202339be01900766fff3674e1651afa93`  
**Data:** 10/12/2026

## Escopo e método

O teste percorreu as duas listas que formam o catálogo: `exercises` (32 itens) e `extraExercises` (139 itens), após a junção `exercises.push(...extraExercises)`. Foram executadas as funções reais `exerciseMotionMeta` e `muscleMeta` extraídas do HTML para cada registro. Também foram verificados nomes, instruções duplicadas, presença de indicação respiratória, dose numérica, identificadores musculares SVG e regras CSS/Three.js das sete animações recentes.

Esta é uma verificação estática de código e dados. Não equivale a execução visual em navegador, validação biomecânica clínica ou teste presencial.

## Resultado geral

- Registros percorridos: **171/171**.
- Nomes únicos: **171/171**.
- Nomes duplicados: **0**.
- Instruções completas duplicadas: **0**.
- Exercícios sem categoria de movimento reconhecida: **0**.
- Exercícios sem grupo muscular textual: **0**.
- Exercícios com indicação respiratória ausente: **6** — Bird-dog; Dead bug; Marcha abdominal deitado; Deslizamento de calcanhar; Dead bug alternado; Marcha sentada para iliopsoas.
- Exercícios sem dose numérica detectável: **0** — nenhum.
- IDs musculares referenciados mas inexistentes no SVG: **m-shoulders**. Afeta **Elevação de braços em Y na parede (#130)** e **Elevação frontal curta com polegares para cima (#153)**.
- Os demais IDs usados pelo catálogo existem no SVG: m-chest, m-back, m-core, m-arms, m-glutes, m-quads e m-calves.

## Falhas e ressalvas encontradas

1. **Seis instruções sem orientação respiratória explícita:** Bird-dog (#8), Dead bug (#9), Bird-dog com pausa (#24), Marcha abdominal deitado (#39), Deslizamento de calcanhar (#41), Dead bug alternado (#42) e Marcha sentada para iliopsoas (#44).  
2. **Região dos ombros sem alvo SVG:** o código pede `m-shoulders`, mas esse ID não está presente no desenho anatômico. O destaque muscular dessas duas fichas não pode funcionar como programado.
3. **Mapeamentos que precisam de correção individual:** Elevação lateral leve (#20), Deslizamento de braços na parede (#22), Deslizamento escapular na parede (#90), rotações isométricas interna/externa do ombro (#91–92), Flexão isométrica de quadril com toalha (#135), Remada escapular com toalha sentado (#150) e Alcance diagonal sentado (#120). As categorias/indicações atuais não representam com precisão o gesto ou o grupo muscular pretendido.
4. **Sete animações recentes:** as classes CSS e keyframes existem para wall-y, leg-slide, supine-knee, hip-isometric, bridge-pause, heel-raise e chest-squeeze. Porém, a função de pose do avatar Three.js não tem ramificações específicas para essas sete chaves; elas caem no movimento genérico mínimo do tronco. Portanto, a animação específica foi encontrada no avatar SVG/CSS, mas **não** no avatar 3D.
5. **Limitação de postura do avatar:** o avatar anatômico permanece em pé. Não representa fielmente exercícios supinos/deitados ou sentados, mesmo quando há animação CSS de membros.
6. **Mapeamento de músculos genérico em algumas fichas de mobilidade/alongamento:** vários exercícios recebem o mesmo grupo “músculos posturais” e IDs de tronco/costas, o que não garante destaque do músculo principal do gesto.

## Lista individual dos 171 exercícios

| Nº | Exercício | Movimento atribuído | Grupo muscular indicado | Resultado da triagem |
|---:|---|---|---|---|
| 1 | Agachamento com peso corporal | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 2 | Sentar e levantar da cadeira | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 3 | Ponte de quadril | bridge | Glúteos e posteriores da coxa | SEM ALERTA ESTÁTICO |
| 4 | Elevação de panturrilha | calf | Panturrilhas e músculos do tornozelo | SEM ALERTA ESTÁTICO |
| 5 | Flexão na parede | push | Peitoral, deltoides e tríceps | SEM ALERTA ESTÁTICO |
| 6 | Remada com elástico | row | Costas e estabilizadores escapulares | SEM ALERTA ESTÁTICO |
| 7 | Retração escapular suave | row | Costas e estabilizadores escapulares | SEM ALERTA ESTÁTICO |
| 8 | Bird-dog | core | Abdômen e estabilizadores | SEM CUE RESPIRATÓRIO |
| 9 | Dead bug | core | Abdômen e estabilizadores | SEM CUE RESPIRATÓRIO |
| 10 | Caminhada leve | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 11 | Mobilidade torácica confortável | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 12 | Respiração diafragmática tranquila | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 13 | Agachamento com apoio | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 14 | Subida em degrau baixo | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 15 | Dobradiça de quadril com bastão | hinge | Glúteos e posteriores da coxa | SEM ALERTA ESTÁTICO |
| 16 | Abdução de quadril em pé | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 17 | Extensão de quadril em pé | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 18 | Flexão de cotovelos com halteres | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 19 | Extensão de cotovelos com elástico | triceps | Tríceps | SEM ALERTA ESTÁTICO |
| 20 | Elevação lateral leve | push | Peitoral, deltoides e tríceps | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 21 | Rotação externa com elástico leve | raise | Manguito rotador e deltoides | SEM ALERTA ESTÁTICO |
| 22 | Deslizamento de braços na parede | push | Peitoral, deltoides e tríceps | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 23 | Prancha lateral com joelhos apoiados | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 24 | Bird-dog com pausa | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 25 | Mobilidade de tornozelo na parede | mobility | Músculos estabilizadores da articulação | SEM ALERTA ESTÁTICO |
| 26 | Rotação torácica deitado de lado | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 27 | Marcha estacionária com apoio | march | Flexores do quadril e abdômen | SEM ALERTA ESTÁTICO |
| 28 | Puxada baixa com elástico | row | Costas e estabilizadores escapulares | SEM ALERTA ESTÁTICO |
| 29 | Flexão inclinada em bancada firme | push | Peitoral, deltoides e tríceps | SEM ALERTA ESTÁTICO |
| 30 | Ponte de glúteos com pausa | bridge | Glúteos e posteriores da coxa | SEM ALERTA ESTÁTICO |
| 31 | Alongamento de peitoral na parede | mobility | Músculos posturais conforme o gesto | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 32 | Mobilidade cervical suave | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 33 | Abdominal curto | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 34 | Abdominal reverso curto | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 35 | Prancha alta na parede | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 36 | Prancha inclinada na bancada | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 37 | Prancha com joelhos apoiados | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 38 | Prancha lateral na parede | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 39 | Marcha abdominal deitado | core | Abdômen e estabilizadores | SEM CUE RESPIRATÓRIO |
| 40 | Toque alternado de calcanhar | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 41 | Deslizamento de calcanhar | core | Abdômen e estabilizadores | SEM CUE RESPIRATÓRIO |
| 42 | Dead bug alternado | core | Abdômen e estabilizadores | SEM CUE RESPIRATÓRIO |
| 43 | Marcha supina para flexores do quadril | march | Flexores do quadril e abdômen | SEM ALERTA ESTÁTICO |
| 44 | Marcha sentada para iliopsoas | march | Flexores do quadril e abdômen | SEM CUE RESPIRATÓRIO |
| 45 | Flexão de quadril em pé com apoio | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 46 | Flexão de quadril com faixa leve | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 47 | Isometria de flexão de quadril sentado | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 48 | Elevação alternada de joelho em pé | march | Flexores do quadril e abdômen | SEM ALERTA ESTÁTICO |
| 49 | Passo à frente baixo | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 50 | Alongamento suave de flexores do quadril em pé | mobility | Músculos posturais conforme o gesto | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 51 | Alongamento de flexores do quadril com apoio | mobility | Músculos posturais conforme o gesto | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 52 | Flexão de quadril deitado de lado | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 53 | Abdução de quadril deitado de lado | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 54 | Clamshell sem faixa | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 55 | Clamshell com faixa leve | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 56 | Ponte de glúteos com pés elevados | bridge | Glúteos e posteriores da coxa | SEM ALERTA ESTÁTICO |
| 57 | Extensão de quadril em quatro apoios | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 58 | Abdução de quadril em quatro apoios | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 59 | Marcha lateral com faixa leve | march | Flexores do quadril e abdômen | SEM ALERTA ESTÁTICO |
| 60 | Mobilidade de quadril em círculos pequenos | mobility | Músculos estabilizadores da articulação | SEM ALERTA ESTÁTICO |
| 61 | Abertura e fechamento de quadril em pé | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 62 | Alongamento de glúteo sentado | mobility | Músculos posturais conforme o gesto | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 63 | Agachamento parcial na parede | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 64 | Agachamento até cadeira | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 65 | Agachamento sumô curto | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 66 | Afundo estático assistido | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 67 | Extensão de joelho sentado | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 68 | Flexão de joelho em pé | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 69 | Passada para trás assistida curta | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 70 | Subida em degrau com apoio | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 71 | Sentar e levantar com apoio de mãos | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 72 | Agachamento com apoio de mãos | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 73 | Elevação de panturrilha sentado | calf | Panturrilhas e músculos do tornozelo | SEM ALERTA ESTÁTICO |
| 74 | Elevação de panturrilha com joelhos flexionados | calf | Panturrilhas e músculos do tornozelo | SEM ALERTA ESTÁTICO |
| 75 | Dorsiflexão de tornozelo sentado | calf | Panturrilhas e músculos do tornozelo | SEM ALERTA ESTÁTICO |
| 76 | Ponta do pé com faixa leve | calf | Panturrilhas e músculos do tornozelo | SEM ALERTA ESTÁTICO |
| 77 | Inversão de tornozelo com faixa | calf | Panturrilhas e músculos do tornozelo | SEM ALERTA ESTÁTICO |
| 78 | Eversão de tornozelo com faixa | calf | Panturrilhas e músculos do tornozelo | SEM ALERTA ESTÁTICO |
| 79 | Equilíbrio bipodal com base reduzida | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 80 | Caminhada calcanhar-ponta assistida | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 81 | Mobilidade de tornozelo sentado | mobility | Músculos estabilizadores da articulação | SEM ALERTA ESTÁTICO |
| 82 | Alongamento de panturrilha na parede | mobility | Músculos posturais conforme o gesto | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 83 | Flexão de parede com pegada neutra | push | Peitoral, deltoides e tríceps | SEM ALERTA ESTÁTICO |
| 84 | Pressão isométrica de mãos na parede | push | Peitoral, deltoides e tríceps | SEM ALERTA ESTÁTICO |
| 85 | Supino no chão sem carga | push | Peitoral, deltoides e tríceps | SEM ALERTA ESTÁTICO |
| 86 | Abertura de braços deitado sem carga | push | Peitoral, deltoides e tríceps | SEM ALERTA ESTÁTICO |
| 87 | Remada com faixa sentada | row | Costas e estabilizadores escapulares | SEM ALERTA ESTÁTICO |
| 88 | Remada unilateral com apoio | row | Costas e estabilizadores escapulares | SEM ALERTA ESTÁTICO |
| 89 | Retração escapular sentada | row | Costas e estabilizadores escapulares | SEM ALERTA ESTÁTICO |
| 90 | Deslizamento escapular na parede | push | Peitoral, deltoides e tríceps | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 91 | Rotação externa isométrica na parede | raise | Manguito rotador e deltoides | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 92 | Rotação interna isométrica na parede | raise | Manguito rotador e deltoides | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 93 | Flexão de cotovelo isométrica | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 94 | Extensão de cotovelo isométrica | triceps | Tríceps | SEM ALERTA ESTÁTICO |
| 95 | Rosca martelo com carga leve | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 96 | Extensão de tríceps com faixa leve | triceps | Tríceps | SEM ALERTA ESTÁTICO |
| 97 | Pronação e supinação do antebraço | mobility | Músculos do antebraço e da mão | SEM ALERTA ESTÁTICO |
| 98 | Flexão de punho sem carga | mobility | Músculos do antebraço e da mão | SEM ALERTA ESTÁTICO |
| 99 | Extensão de punho sem carga | mobility | Músculos do antebraço e da mão | SEM ALERTA ESTÁTICO |
| 100 | Abertura dos dedos com elástico leve | mobility | Músculos do antebraço e da mão | SEM ALERTA ESTÁTICO |
| 101 | Aperto de toalha macia | mobility | Músculos do antebraço e da mão | SEM ALERTA ESTÁTICO |
| 102 | Mobilidade de dedos e polegar | mobility | Músculos do antebraço e da mão | SEM ALERTA ESTÁTICO |
| 103 | Mobilidade cervical de rotação curta | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 104 | Inclinação cervical lateral curta | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 105 | Retração cervical suave | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 106 | Mobilidade torácica sentado | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 107 | Extensão torácica na cadeira | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 108 | Gato-vaca em quatro apoios | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 109 | Postura da criança adaptada | mobility | Músculos posturais conforme o gesto | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 110 | Rotação lombar supina curta | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 111 | Inclinação pélvica em pé | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 112 | Rotação de tronco em pé curta | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 113 | Transferência de peso lateral | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 114 | Passo lateral curto | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 115 | Caminhada em oito entre marcas | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 116 | Marcha alternada com pausa e apoio | march | Flexores do quadril e abdômen | SEM ALERTA ESTÁTICO |
| 117 | Marcha lateral com apoio | march | Flexores do quadril e abdômen | SEM ALERTA ESTÁTICO |
| 118 | Passos alternados sobre marca baixa | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 119 | Toque alternado em alvo à frente | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 120 | Alcance diagonal sentado | mobility | Músculos do antebraço e da mão | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 121 | Caminhada com mudança de direção ampla | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 122 | Equilíbrio com base semi-tandem assistido | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 123 | Caminhada leve com intervalos | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 124 | Bicicleta estacionária leve | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 125 | Dança livre de baixo impacto | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 126 | Respiração com expansão costal | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 127 | Alongamento posterior da coxa sentado | mobility | Músculos posturais conforme o gesto | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 128 | Dorsiflexão ativa de tornozelo sentado | calf | Panturrilhas e músculos do tornozelo | SEM ALERTA ESTÁTICO |
| 129 | Alongamento suave de peitoral na parede | mobility | Músculos posturais conforme o gesto | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 130 | Elevação de braços em Y na parede | wall-y | Trapézio inferior, serrátil anterior e deltoides | ID MUSCULAR AUSENTE |
| 131 | Marcha sentada alternada | march | Flexores do quadril e abdômen | SEM ALERTA ESTÁTICO |
| 132 | Mobilidade torácica em rotação deitado | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 133 | Pressão abdominal com expiração | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 134 | Deslizamento alternado de pernas | leg-slide | Abdômen e flexores do quadril em controle | SEM ALERTA ESTÁTICO |
| 135 | Flexão isométrica de quadril com toalha | mobility | Músculos do antebraço e da mão | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 136 | Elevação baixa de joelho em decúbito dorsal | supine-knee | Flexores do quadril e estabilizadores abdominais | SEM ALERTA ESTÁTICO |
| 137 | Extensão de quadril em pé com apoio bilateral | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 138 | Abdução isométrica de quadril sentado | hip-isometric | Glúteo médio e mínimo | SEM ALERTA ESTÁTICO |
| 139 | Ponte curta com pausa de 2 segundos | bridge-pause | Glúteo máximo e extensores do quadril | SEM ALERTA ESTÁTICO |
| 140 | Rotação externa de quadril sentado sem faixa | hip | Rotadores externos do quadril e glúteos | SEM ALERTA ESTÁTICO |
| 141 | Inclinação pélvica supina curta | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 142 | Transferência de peso em base confortável | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 143 | Prancha inclinada com toque alternado de ombro | core | Abdômen e estabilizadores | SEM ALERTA ESTÁTICO |
| 144 | Marcha em pé com pausa isométrica | march | Flexores do quadril e abdômen | SEM ALERTA ESTÁTICO |
| 145 | Flexão de quadril sentado com pausa | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 146 | Abdução de quadril em pé com apoio | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 147 | Extensão de quadril em pé com joelho flexionado | hip | Glúteos e flexores do quadril | SEM ALERTA ESTÁTICO |
| 148 | Mini agachamento com alcance frontal | squat | Quadríceps e glúteos | SEM ALERTA ESTÁTICO |
| 149 | Elevação de calcanhares em pé com apoio | heel-raise | Gastrocnêmio e sóleo | SEM ALERTA ESTÁTICO |
| 150 | Remada escapular com toalha sentado | mobility | Músculos do antebraço e da mão | MAPEAMENTO/ANIMAÇÃO REVISAR |
| 151 | Rotação torácica sentado com braços cruzados | mobility | Músculos posturais conforme o gesto | SEM ALERTA ESTÁTICO |
| 152 | Equilíbrio com apoio e toque posterior do pé | walk | Membros inferiores e estabilizadores | SEM ALERTA ESTÁTICO |
| 153 | Elevação frontal curta com polegares para cima | raise | Deltoide anterior e estabilizadores escapulares | ID MUSCULAR AUSENTE |
| 154 | Rotação externa de ombro com cotovelo apoiado | raise | Manguito rotador e deltoides | SEM ALERTA ESTÁTICO |
| 155 | Deslizamento de braços em diagonal na parede | push | Peitoral, deltoides e tríceps | SEM ALERTA ESTÁTICO |
| 156 | Supino com elástico sentado | push | Peitoral, deltoides e tríceps | SEM ALERTA ESTÁTICO |
| 157 | Aperto de almofada à frente do peito | chest-squeeze | Peitoral maior e músculos estabilizadores do ombro | SEM ALERTA ESTÁTICO |
| 158 | Flexão inclinada na parede com pausa | push | Peitoral, deltoides e tríceps | SEM ALERTA ESTÁTICO |
| 159 | Remada alta baixa com elástico sentado | row | Costas e estabilizadores escapulares | SEM ALERTA ESTÁTICO |
| 160 | Puxada diagonal com elástico leve | row | Costas e estabilizadores escapulares | SEM ALERTA ESTÁTICO |
| 161 | Remada com apoio no encosto da cadeira | row | Costas e estabilizadores escapulares | SEM ALERTA ESTÁTICO |
| 162 | Rosca direta com faixa elástica leve | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 163 | Rosca alternada sentada sem impulso | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 164 | Rosca isométrica contra a outra mão | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 165 | Rosca concentrada sentada | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 166 | Rosca martelo cruzada | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 167 | Rosca inversa com halteres leves | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 168 | Rosca unilateral com elástico sentado | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 169 | Rosca com costas apoiadas na parede | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 170 | Rosca supinada com pausa no meio | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |
| 171 | Rosca alternada com descida lenta | curl | Bíceps e braquial | SEM ALERTA ESTÁTICO |

## Conclusão

**Status: REPROVADO PARA APROVAÇÃO VISUAL/BIOMECÂNICA FINAL.** O catálogo e suas funções de seleção foram percorridos individualmente, mas foram encontrados defeitos de mapeamento muscular, respiração e animação 3D. A correção deve ocorrer antes de qualquer merge ou publicação. Ainda falta abrir e testar visualmente cada exercício em navegador e em tela móvel.

**Publicação:** nenhuma alteração foi feita na `main`; nenhum merge ou deploy Vercel foi iniciado.
