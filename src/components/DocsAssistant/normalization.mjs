/**
 * Normalización determinista para el asistente del manual.
 *
 * Se aplica tanto al contenido indexado como a las consultas para que las
 * variantes con tildes, mayúsculas, signos o sinónimos del dominio converjan
 * a los mismos términos de búsqueda. No depende de servicios externos.
 */

export const STOPWORDS = new Set([
  'a',
  'al',
  'algo',
  'algun',
  'alguna',
  'algunas',
  'alguno',
  'algunos',
  'ante',
  'antes',
  'aquel',
  'aquella',
  'aquellas',
  'aquello',
  'aquellos',
  'asi',
  'aun',
  'bajo',
  'bien',
  'cada',
  'como',
  'con',
  'contra',
  'cual',
  'cuales',
  'cualquier',
  'cuando',
  'cuanto',
  'de',
  'del',
  'desde',
  'donde',
  'dos',
  'el',
  'ella',
  'ellas',
  'ello',
  'ellos',
  'en',
  'entre',
  'era',
  'eran',
  'eres',
  'es',
  'esa',
  'esas',
  'ese',
  'eso',
  'esos',
  'esta',
  'estas',
  'este',
  'esto',
  'estos',
  'estoy',
  'fue',
  'fueron',
  'ha',
  'han',
  'hasta',
  'hay',
  'la',
  'las',
  'le',
  'les',
  'lo',
  'los',
  'mas',
  'me',
  'mi',
  'mis',
  'mucho',
  'muy',
  'no',
  'nos',
  'o',
  'otra',
  'otras',
  'otro',
  'otros',
  'para',
  'pero',
  'poco',
  'por',
  'que',
  'quien',
  'quienes',
  'se',
  'sea',
  'ser',
  'si',
  'sin',
  'sobre',
  'son',
  'su',
  'sus',
  'tambien',
  'te',
  'tiene',
  'todo',
  'todos',
  'tu',
  'tus',
  'u',
  'un',
  'una',
  'unas',
  'uno',
  'unos',
  'usted',
  'ustedes',
  'y',
  'ya',
  'yo',
]);

/**
 * Sinónimos del dominio. La clave es la variante normalizada y el valor el
 * término canónico al que se expande. Se indexan ambos para no perder la
 * coincidencia exacta. Mantener la lista pequeña y curada.
 */
export const SYNONYMS = {
  // Contenedores
  container: 'contenedor',
  containers: 'contenedor',
  contenedores: 'contenedor',

  // Usuarios
  user: 'usuario',
  users: 'usuario',
  usuarios: 'usuario',

  // Documentos / cédula
  document: 'cedula',
  documents: 'cedula',
  documento: 'cedula',
  documentos: 'cedula',

  // Acceso
  authentication: 'login',
  autenticacion: 'login',
  ingreso: 'login',
  ingresar: 'login',
  sesion: 'login',

  // Contraseñas
  clave: 'contrasena',
  claves: 'contrasena',
  password: 'contrasena',
  passwords: 'contrasena',
  contrasenas: 'contrasena',

  // Reportes
  informe: 'reporte',
  informes: 'reporte',
  report: 'reporte',
  reports: 'reporte',
  reportes: 'reporte',

  // Entidades del dominio
  cliente: 'cliente',
  clientes: 'cliente',
  customer: 'cliente',
  customers: 'cliente',
  proveedor: 'proveedor',
  proveedores: 'proveedor',
  supplier: 'proveedor',
  suppliers: 'proveedor',
  product: 'producto',
  products: 'producto',
  productos: 'producto',
  invoice: 'factura',
  invoices: 'factura',
  facturas: 'factura',
  currency: 'moneda',
  currencies: 'moneda',
  monedas: 'moneda',
  country: 'pais',
  countries: 'pais',
  paises: 'pais',
  permiso: 'permiso',
  permisos: 'permiso',
  permission: 'permiso',
  permissions: 'permiso',
  role: 'rol',
  roles: 'rol',

  // Verbos frecuentes en las consultas
  creo: 'crear',
  crea: 'crear',
  crean: 'crear',
  creando: 'crear',
  registra: 'registrar',
  registro: 'registrar',
  registran: 'registrar',
  busco: 'buscar',
  busca: 'buscar',
  buscan: 'buscar',
  edito: 'editar',
  edita: 'editar',
  elimino: 'eliminar',
  elimina: 'eliminar',
  borrar: 'eliminar',
  borro: 'eliminar',
  consulto: 'consultar',
  consulta: 'consultar',
};

/**
 * Pasa un texto a minúsculas, quita diacríticos, reemplaza signos por
 * espacios y colapsa espacios repetidos.
 */
export function normalizeText(value) {
  if (value == null) {
    return '';
  }

  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Trocea un texto normalizado y descarta stopwords en español.
 */
export function tokenize(value) {
  const normalized = normalizeText(value);
  if (!normalized) {
    return [];
  }

  return normalized
    .split(' ')
    .filter((token) => token && !STOPWORDS.has(token));
}

/**
 * Expande un término a su forma canónica y conserva la variante original.
 * MiniSearch acepta un arreglo en `processTerm` para indexar sinónimos.
 */
export function processTerm(term) {
  const normalized = normalizeText(term);
  if (!normalized || normalized.includes(' ')) {
    return null;
  }
  if (STOPWORDS.has(normalized)) {
    return null;
  }

  const canonical = SYNONYMS[normalized];
  return canonical && canonical !== normalized
    ? [canonical, normalized]
    : normalized;
}
