export type ProductCategory = 'Áudio' | 'Portáteis' | 'Wearables';
export type ProductCondition = 'Mint' | 'Relic';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  lab: string;
  category: ProductCategory;
  condition: ProductCondition;
  priceBrl: number;
  stock: number;
  image: string;
  imageFit?: 'cover' | 'contain';
  summary: string;
  description: string;
  specs: ProductSpec[];
}

export interface LabProfile {
  name: string;
  origin: string;
  focus: string;
}

export const LABS: LabProfile[] = [
  {
    name: 'Kuro Audio Lab',
    origin: 'Osaka / JP',
    focus: 'Acústica transparente e monitores abertos de precisão.',
  },
  {
    name: 'Kratex Acoustics',
    origin: 'Bengaluru / IN',
    focus: 'Decks de mesa modulares com telemetria integrada.',
  },
  {
    name: 'Wavelink Audio',
    origin: 'Estocolmo / SE',
    focus: 'Gravadores portáteis minimalistas com controle tátil.',
  },
  {
    name: 'Moonshake Lab',
    origin: 'Seul / KR',
    focus: 'Fones modulares com cabeamento externo e chassi translúcido.',
  },
  {
    name: 'Nyx Hardware',
    origin: 'Berlim / DE',
    focus: 'Comunicadores industriais blindados com visor secundário.',
  },
  {
    name: 'AKZA Fieldworks',
    origin: 'São Paulo / BR',
    focus: 'Restauração e modificação de terminais e consoles de campo.',
  },
];

const ASSET_BASE = import.meta.env.BASE_URL;

export const PRODUCTS: Product[] = [
  {
    id: 'disc-01-turntable',
    code: 'VX-01',
    name: 'DISC-01 Transparent Turntable',
    lab: 'Kuro Audio Lab',
    category: 'Áudio',
    condition: 'Mint',
    priceBrl: 4890,
    stock: 3,
    image: `${ASSET_BASE}products/disc-01-turntable.jpg`,
    imageFit: 'cover',
    summary: 'Toca-discos de tração direta em policarbonato cristalino com rotor central anodizado.',
    description:
      'Projetado para expor cada engrenagem do mecanismo analógico. Combina braço em alumínio escovado, motor brushless silencioso e pré-amplificador integrado pronto para monitores de estúdio.',
    specs: [
      { label: 'Chassi', value: 'Policarbonato óptico 12 mm + Alumínio 6061' },
      { label: 'Tração', value: 'Direct Drive quartzo (33 1/3 e 45 RPM)' },
      { label: 'Saídas', value: 'RCA Phono/Line + USB-C 24-bit/96kHz' },
      { label: 'Peso', value: '3.4 kg' },
      { label: 'Origem', value: 'Lote Osaka 2026 / Mint' },
    ],
  },
  {
    id: 'kratex-desk-deck',
    code: 'VX-02',
    name: 'KRATEX Desk Deck OS',
    lab: 'Kratex Acoustics',
    category: 'Áudio',
    condition: 'Mint',
    priceBrl: 2950,
    stock: 5,
    image: `${ASSET_BASE}products/kratex-desk-deck.jpg`,
    imageFit: 'cover',
    summary: 'Speaker modular de mesa com visor OLED duplo, dial rotativo e ticker de cripto nativo.',
    description:
      'Combina módulo acústico laranja fosco de alta definição com base em composto mineral escuro. Exibe espectro de áudio em tempo real, relógio e cotações de BTC/ETH diretamente na bancada.',
    specs: [
      { label: 'Drivers', value: 'Full-range 45 mm + Radiador passivo traseiro' },
      { label: 'Telas', value: 'Duplo OLED antirreflexo (Telemetria + Player)' },
      { label: 'Conexões', value: 'Wi-Fi 6, Bluetooth 5.3 LDAC, USB-C Audio' },
      { label: 'Peso', value: '1.15 kg' },
      { label: 'Origem', value: 'Lote Bengaluru 2026 / Mint' },
    ],
  },
  {
    id: 'wavelink-1-recorder',
    code: 'VX-03',
    name: 'WAVELINK-1 Field Recorder',
    lab: 'Wavelink Audio',
    category: 'Áudio',
    condition: 'Mint',
    priceBrl: 2190,
    stock: 6,
    image: `${ASSET_BASE}products/wavelink-1-recorder.jpg`,
    imageFit: 'contain',
    summary: 'Gravador portátil de campo com roda jog mecânica e medidores de ganho em tempo real.',
    description:
      'Construído para captura de som em campo sem menus complexos. O dial central permite varredura precisa de faixas enquanto os botões laterais vermelhos ajustam ganho interno e externo no ato.',
    specs: [
      { label: 'Captura', value: '32-bit float / 96 kHz WAV e MP3' },
      { label: 'Armazenamento', value: '128 GB interno + slot microSD' },
      { label: 'Bateria', value: 'Até 18 h de gravação contínua (USB-C)' },
      { label: 'Peso', value: '210 g' },
      { label: 'Origem', value: 'Lote Estocolmo 2026 / Mint' },
    ],
  },
  {
    id: 'rec-04-voice-unit',
    code: 'VX-04',
    name: 'REC-04 Minimal Voice Unit',
    lab: 'Wavelink Audio',
    category: 'Áudio',
    condition: 'Mint',
    priceBrl: 1680,
    stock: 8,
    image: `${ASSET_BASE}products/rec-04-voice-unit.jpg`,
    imageFit: 'cover',
    summary: 'Unidade de gravação de voz com grade acústica perfurada e teclas táteis de curso curto.',
    description:
      'Interface direta com quatro comandos físicos e visualização limpa da forma de onda. Sincroniza notas de áudio via Wi-Fi local sem depender de assinatura em nuvem.',
    specs: [
      { label: 'Microfones', value: 'Array estéreo MEMS direcional' },
      { label: 'Tela', value: 'OLED monocromático de alto contraste' },
      { label: 'Sincronia', value: 'Wi-Fi local + Transferência USB-C' },
      { label: 'Peso', value: '165 g' },
      { label: 'Origem', value: 'Lote Estocolmo 2026 / Mint' },
    ],
  },
  {
    id: 'moonshake-modular-cans',
    code: 'VX-05',
    name: 'MOONSHAKE Modular Cans',
    lab: 'Moonshake Lab',
    category: 'Wearables',
    condition: 'Mint',
    priceBrl: 2450,
    stock: 4,
    image: `${ASSET_BASE}products/moonshake-modular-cans.png`,
    imageFit: 'cover',
    summary: 'Headphone over-ear com cápsulas transparentes, baterias AA visíveis e cabos modulares.',
    description:
      'Todas as conexões ficam acessíveis externamente para reparo rápido. Possui alimentação por pilhas recarregáveis removíveis e almofadas acústicas de espuma de alta densidade.',
    specs: [
      { label: 'Driver', value: 'Dinâmico 50 mm com imã de neodímio' },
      { label: 'Impedância', value: '32 Ohms / Cabo P2 destacável' },
      { label: 'Energia', value: '2x AA recarregáveis (amplificação ativa)' },
      { label: 'Peso', value: '340 g' },
      { label: 'Origem', value: 'Lote Seul 2026 / Mint' },
    ],
  },
  {
    id: 'porta-84-monitor',
    code: 'VX-06',
    name: 'PORTA-84 Open-Ear Monitor',
    lab: 'Kuro Audio Lab',
    category: 'Wearables',
    condition: 'Mint',
    priceBrl: 890,
    stock: 9,
    image: `${ASSET_BASE}products/porta-84-monitor.jpg`,
    imageFit: 'cover',
    summary: 'Monitor leve de arco metálico dobrável com ajuste mecânico de pressão lateral.',
    description:
      'Releitura industrial de fones portáteis dos anos 80. O arco em aço inoxidável e o seletor ComfortZone garantem uso prolongado em deslocamento com assinatura sonora aberta e detalhada.',
    specs: [
      { label: 'Estrutura', value: 'Aço inox escovado + ABS cinza industrial' },
      { label: 'Resposta', value: '15 Hz a 25.000 Hz' },
      { label: 'Conector', value: 'P2 3.5 mm banhado a ouro' },
      { label: 'Peso', value: '79 g' },
      { label: 'Origem', value: 'Lote Osaka 2026 / Mint' },
    ],
  },
  {
    id: 'mono-x-comm',
    code: 'VX-07',
    name: 'MONO-X Concrete Comm',
    lab: 'Nyx Hardware',
    category: 'Portáteis',
    condition: 'Mint',
    priceBrl: 5490,
    stock: 2,
    image: `${ASSET_BASE}products/mono-x-comm.jpg`,
    imageFit: 'cover',
    summary: 'Comunicador portátil com traseira translúcida fumê e visor secundário de telemetria.',
    description:
      'Sistema operacional enxuto sem rastreadores comerciais. O visor traseiro mostra notificações essenciais e status de criptografia sem precisar acender a tela principal.',
    specs: [
      { label: 'Corpo', value: 'Policarbonato fumê + Chassi em liga cinza' },
      { label: 'Visor Traseiro', value: 'E-Ink / OLED de baixo consumo' },
      { label: 'Segurança', value: 'Chave física de microfone e rádio' },
      { label: 'Peso', value: '218 g' },
      { label: 'Origem', value: 'Lote Berlim 2026 / Mint' },
    ],
  },
  {
    id: 'akza-orbital-terminal',
    code: 'VX-08',
    name: 'AKZA Orbital Terminal',
    lab: 'AKZA Fieldworks',
    category: 'Portáteis',
    condition: 'Relic',
    priceBrl: 3750,
    stock: 1,
    image: `${ASSET_BASE}products/akza-orbital-terminal.jpg`,
    imageFit: 'cover',
    summary: 'Terminal portátil de campo restaurado com carcaça marcada por uso real e eletrônica nova.',
    description:
      'Peça única recuperada de equipamento industrial desativado e reconstruída internamente pela AKZA Fieldworks. Mantém a pátina externa original sobre placa Linux embarcada moderna.',
    specs: [
      { label: 'Condição', value: 'Relíquia única / Chassi original preservado' },
      { label: 'Interno', value: 'SBC ARM quad-core + Display IPS 4"' },
      { label: 'Portas', value: 'USB-C, Serial UART, Saída de áudio P2' },
      { label: 'Peso', value: '480 g' },
      { label: 'Origem', value: 'Restauração São Paulo / Peça 01 de 01' },
    ],
  },
  {
    id: 'deck-99-handheld',
    code: 'VX-09',
    name: 'DECK-99 Salvaged Handheld',
    lab: 'AKZA Fieldworks',
    category: 'Portáteis',
    condition: 'Relic',
    priceBrl: 3120,
    stock: 1,
    image: `${ASSET_BASE}products/deck-99-handheld.jpg`,
    imageFit: 'cover',
    summary: 'Console portátil retrô-cyber com tela monocromática fósforo verde e dial laranja tátil.',
    description:
      'Recondicionado para síntese chiptune, diagnóstico serial e jogos retro. Conta com D-Pad mecânico revisado, botões de acionamento firme e acabamento desgastado selado em verniz fosco.',
    specs: [
      { label: 'Condição', value: 'Relíquia única / Selagem fosca protetiva' },
      { label: 'Tela', value: 'LCD retroiluminado tom fósforo ciano/verde' },
      { label: 'Controles', value: 'D-Pad tátil + Dial rotativo laranja' },
      { label: 'Peso', value: '390 g' },
      { label: 'Origem', value: 'Restauração São Paulo / Peça 01 de 01' },
    ],
  },
];
