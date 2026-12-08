export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 10,
  slug: "ova-10-cabos-conectores",
  titulo: "Guia e Desafio de Cabos e Conectores",
  tituloCurto: "Cabos e Conectores",
  subtitulo: "Associe portas, cabos, velocidades e funções em um quiz visual.",
  disciplina: "Manutenção e Arquitetura de Computadores",
  disciplinasVinculadas: ["Manutenção de Computadores", "Arquitetura de Computadores"],
  descricao:
    "Quiz visual com ilustrações SVG de portas e cabos (HDMI, DisplayPort, USB-C, RJ-45, SATA, M.2, VGA e P2) para associar nome, velocidade e função.",
  objetivos: [
    "Identificar conectores usados em computadores e periféricos.",
    "Relacionar cada conector à sua função e às suas limitações.",
    "Comparar velocidades e padrões de transmissão.",
    "Recomendar o cabo adequado para cada necessidade.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-10-cabos-conectores",
}
