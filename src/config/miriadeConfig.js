/**
 * Keskitetyt Miriade-rajapinnan konfiguraatioasetukset
 */
export const MIRIADE_CONFIG = {
  baseUrl: 'https://ssp.imcce.fr/webservices/miriade/api/ephemcc.php',
  params: {
    '-name': 'p:Mercury',
    '-observer': '500',
    '-tscale': 'UTC',
    '-teph': '2',
    '-rplane': '2',
    '-tcoor': '1',
    '-ep': '2026-12-01T00:00:00',
    '-nbd': '5',
    '-step': '1d',
    '-mime': 'json'
  }
};