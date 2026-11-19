// Catálogo de causas de siniestros (compartido por Siniestros y Dashboard).
// Para agregar o renombrar una categoría, edítala aquí. 'Otra' debe quedar al final.
export const CAUSAS = [
  'Accidente / Traumatismo',
  'Enfermedad respiratoria',
  'Enfermedad gastrointestinal',
  'Enfermedad cardiovascular / Hipertensión',
  'Diabetes / Endocrino',
  'Infección / Fiebre',
  'Dolor osteomuscular',
  'Ginecología / Obstetricia',
  'Urología / Renal',
  'Neurología',
  'Oftalmología',
  'Dermatología',
  'Odontología',
  'Salud mental',
  'Control / Chequeo preventivo',
  'Estudios / Exámenes',
  'Cirugía',
  'Otra',
];

export const SIN_CLASIFICAR = 'Sin clasificar';

/** Devuelve la categoría de catálogo del siniestro; los registros antiguos con texto libre → 'Sin clasificar'. */
export function categoriaCausa(causa) {
  const c = String(causa ?? '').trim().toLowerCase();
  return CAUSAS.find((x) => x.toLowerCase() === c) || SIN_CLASIFICAR;
}

