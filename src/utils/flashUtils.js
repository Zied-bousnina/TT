// utils/flashEstimationUtils.js

export const keyToLabel = {
  petit: 'Petit',
  moyen: 'Moyen',
  grand: 'Grand',
  tres_grand: 'Très grand',
};

// Fonction label => clé
export const labelToKey = (label) => {
  const map = {
    'Mini': 'mini',
    'Petit': 'petit',
    'Moyen': 'moyen',
    'Grand': 'grand',
    'Très grand': 'tres_grand',
  };
  return map[label];
};

// Plages d'estimation par clé
export const estimationRanges = {
  petit: '100 - 150 €',
  moyen: '150 - 200 €',
  grand: '200 - 250 €',
  tres_grand: '250 - 300 €',
};

/**
 * Récupère la plage d’estimation en fonction du label de taille (ex: "Grand")
 * Retourne '—' si label inconnu ou estimation non définie.
 */
export function getEstimationBySizeLabel(sizeLabel, priceBySize) {
  const key = labelToKey(sizeLabel);
  if (!key || !priceBySize || !priceBySize[key]) return '—';
  const basePrice = priceBySize[key];
  const upperPrice = basePrice + 50;
  return `${basePrice} € - ${upperPrice} €`;
}