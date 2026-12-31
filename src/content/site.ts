/**
 * Configuración do sitio.
 * Cambia estes valores sen tocar o resto do código.
 */
export const site = {
  name: 'A Rede Comunicación',
  url: 'https://sobrearede.com',
  localeDefault: 'gl' as const,

  /**
   * Mentres sexa `true`, todas as páxinas levan
   * `<meta name="robots" content="noindex">`.
   * Pon `false` no lanzamento.
   */
  noindex: true,

  /** Déixaos baleiros para que non se amosen. */
  email: '',
  phone: '+34 692 50 26 76',
  /** Número de WhatsApp, só díxitos, con prefixo de país. */
  whatsapp: '34692502676',

  linkedin: 'https://www.linkedin.com/company/a-rede-comunicacion',
  location: 'Mondariz-Balneario',
};
