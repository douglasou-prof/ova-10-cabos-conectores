export type Connector = {
  id: 'hdmi' | 'displayport' | 'usbc' | 'rj45' | 'sata' | 'm2' | 'vga' | 'p2'
  name: string
  full: string
  function: string
  speed: string
  use: string
  nameExplanation: string
  functionExplanation: string
  speedExplanation: string
}

export type QuestionKind = 'name' | 'function' | 'speed'

export type Question = {
  kind: QuestionKind
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

export const CONNECTORS: Connector[] = [
  {
    id: 'hdmi',
    name: 'HDMI',
    full: 'High-Definition Multimedia Interface',
    function: 'Vídeo e áudio digital no mesmo cabo',
    speed: 'Até 48 Gb/s no HDMI 2.1, com 4K a 120 Hz',
    use: 'TVs, monitores, consoles e projetores',
    nameExplanation:
      'O HDMI é o conector trapezoidal com 19 pinos, o mais comum para ligar TVs, monitores e consoles.',
    functionExplanation:
      'O HDMI leva vídeo e áudio digital pelo mesmo cabo: um único cabo conecta o PC à TV ou ao monitor com som.',
    speedExplanation:
      'O HDMI 2.1 chega a 48 Gb/s e suporta 4K a 120 Hz. Versões antigas, como a 1.4, ficam em 10,2 Gb/s.',
  },
  {
    id: 'displayport',
    name: 'DisplayPort',
    full: 'DisplayPort (DP)',
    function: 'Vídeo e áudio digital para monitores e múltiplas telas',
    speed: 'Até 77,4 Gb/s no DisplayPort 2.0',
    use: 'Monitores, placas de vídeo e docking stations',
    nameExplanation:
      'O DisplayPort tem corpo retangular com uma trava lateral e 20 pinos. É o padrão preferido em placas de vídeo e monitores gamer.',
    functionExplanation:
      'Além de vídeo e áudio digital, o DisplayPort permite ligar vários monitores em sequência (daisy chain).',
    speedExplanation:
      'O DisplayPort 1.4 chega a 32,4 Gb/s e o 2.0 a 77,4 Gb/s — banda de sobra para monitores de alta taxa de atualização.',
  },
  {
    id: 'usbc',
    name: 'USB-C',
    full: 'USB Type-C',
    function: 'Dados, vídeo e energia em um conector reversível',
    speed: 'Até 40 Gb/s (USB4) e carga de até 240 W',
    use: 'Notebooks, celulares, docks e carregadores',
    nameExplanation:
      'O USB-C é o conector oval e reversível: encaixa dos dois lados, sem precisar olhar a posição.',
    functionExplanation:
      'Um único USB-C pode transportar dados, vídeo e energia — inclusive recarregar um notebook.',
    speedExplanation:
      'O USB 3.2 Gen 2x2 chega a 20 Gb/s, o USB4 a 40 Gb/s e o USB Power Delivery 3.1 entrega até 240 W.',
  },
  {
    id: 'rj45',
    name: 'RJ-45',
    full: 'Registered Jack 45 (Ethernet)',
    function: 'Rede cabeada Ethernet com 8 contatos',
    speed: '1 Gb/s no Cat5e e até 10 Gb/s no Cat6a',
    use: 'Redes cabeadas, switches e roteadores',
    nameExplanation:
      'O RJ-45 é o plugue de rede com 8 contatos dourados e uma trava plástica para não soltar do switch.',
    functionExplanation:
      'O RJ-45 conecta o computador à rede cabeada por meio de switches e roteadores, com mais estabilidade que o Wi-Fi.',
    speedExplanation:
      'Com cabo Cat5e o RJ-45 chega a 1 Gb/s; com Cat6a alcança 10 Gb/s e com Cat8 chega a 40 Gb/s em distâncias curtas.',
  },
  {
    id: 'sata',
    name: 'SATA',
    full: 'Serial ATA',
    function: 'HDs, SSDs SATA e drives ópticos na placa-mãe',
    speed: 'Até 6 Gb/s no SATA III, cerca de 550 MB/s',
    use: 'HDs, SSDs SATA e drives de DVD/Blu-ray',
    nameExplanation:
      'O SATA tem formato em L, com 7 pinos de dados e um conector separado, mais largo, para a energia.',
    functionExplanation:
      'O SATA liga HDs, SSDs SATA e drives ópticos à placa-mãe usando dois cabos: dados e energia.',
    speedExplanation:
      'O SATA III chega a 6 Gb/s, cerca de 550 MB/s na prática — bem menos que um SSD NVMe moderno.',
  },
  {
    id: 'm2',
    name: 'M.2',
    full: 'M.2 (NGFF, formato 2280)',
    function: 'SSD NVMe compacto ligado direto à placa-mãe',
    speed: 'Até 7.000 MB/s em SSD NVMe PCIe 4.0',
    use: 'SSDs NVMe, placas Wi-Fi e módulos de expansão',
    nameExplanation:
      'O M.2 é uma plaquinha fina e alongada (formato 2280) que encaixa direto na placa-mãe, sem cabos.',
    functionExplanation:
      'O slot M.2 recebe SSDs NVMe, placas de Wi-Fi e outros módulos compactos, economizando espaço no gabinete.',
    speedExplanation:
      'Um SSD M.2 NVMe PCIe 4.0 chega a 7.000 MB/s; no PCIe 5.0 passa de 12.000 MB/s.',
  },
  {
    id: 'vga',
    name: 'VGA',
    full: 'Video Graphics Array',
    function: 'Vídeo analógico em RGB para equipamentos antigos',
    speed: 'Analógico: até 2048x1536 a 85 Hz',
    use: 'Monitores e projetores antigos (legado)',
    nameExplanation:
      'O VGA é o conector azul em forma de D com 15 pinos, presente em equipamentos mais antigos.',
    functionExplanation:
      'O VGA transmite apenas vídeo, em sinal analógico dividido nos canais RGB (vermelho, verde e azul).',
    speedExplanation:
      'O VGA é analógico: chega a 2048x1536 a 85 Hz, sofre com interferência e não transporta áudio.',
  },
  {
    id: 'p2',
    name: 'P2 (3,5 mm)',
    full: 'Plugue P2 / TRRS de 3,5 mm',
    function: 'Áudio analógico para fones e caixas de som',
    speed: 'Analógico: sem taxa de dados; depende do DAC',
    use: 'Fones, microfones e caixas de som',
    nameExplanation:
      'O P2 é o plugue redondo de 3,5 mm, com anéis metálicos que separam canais e microfone (TRRS).',
    functionExplanation:
      'O P2 leva áudio analógico para fones, microfones e caixas de som — não transporta vídeo nem dados.',
    speedExplanation:
      'O P2 é analógico e não tem taxa de dados: a qualidade depende do conversor digital-analógico (DAC) do aparelho.',
  },
]

const PROMPTS: Record<QuestionKind, string> = {
  name: 'Qual é o nome deste conector?',
  function: 'Qual é a função principal deste conector?',
  speed: 'Qual velocidade ou característica combina com este conector?',
}

function poolFor(kind: QuestionKind): string[] {
  return CONNECTORS.map((connector) => {
    if (kind === 'name') return connector.name
    if (kind === 'function') return connector.function
    return connector.speed
  })
}

function correctFor(connector: Connector, kind: QuestionKind): string {
  if (kind === 'name') return connector.name
  if (kind === 'function') return connector.function
  return connector.speed
}

function explanationFor(connector: Connector, kind: QuestionKind): string {
  if (kind === 'name') return connector.nameExplanation
  if (kind === 'function') return connector.functionExplanation
  return connector.speedExplanation
}

export function buildQuestion(connectorIndex: number, kind: QuestionKind): Question {
  const connector = CONNECTORS[connectorIndex]
  const correct = correctFor(connector, kind)
  const pool = poolFor(kind)
  const questionIndex = kind === 'name' ? 0 : kind === 'function' ? 1 : 2

  const distractors: string[] = []
  let step = 1
  while (distractors.length < 3 && step < 40) {
    const candidate = pool[(connectorIndex + step * 3 + questionIndex) % pool.length]
    if (candidate !== correct && !distractors.includes(candidate)) distractors.push(candidate)
    step += 1
  }

  const all = [correct, ...distractors]
  const shift = (connectorIndex * 2 + questionIndex) % 4
  const options = all.map((_, index) => all[(index + shift) % 4])

  return {
    kind,
    prompt: PROMPTS[kind],
    options,
    correctIndex: options.indexOf(correct),
    explanation: explanationFor(connector, kind),
  }
}

export const TOTAL_QUESTIONS = CONNECTORS.length * 3
export const POINTS_PER_QUESTION = 5
