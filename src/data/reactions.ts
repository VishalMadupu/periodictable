export interface Reaction {
  id: string;
  elements: string[]; // Symbols of elements involved
  equation: string;
  result: string;
  explanation: string;
  type: 'safe' | 'explosive' | 'gas' | 'liquid';
  animation: 'bubble' | 'spark' | 'cloud' | 'glow';
  imageUrl?: string;
}

export const reactions: Reaction[] = [
  {
    id: 'h2o',
    elements: ['H', 'O'],
    equation: '2H₂ + O₂ → 2H₂O',
    result: 'Water',
    explanation: 'Two parts Hydrogen and one part Oxygen make refreshing water! It\'s the most important liquid on Earth.',
    type: 'safe',
    animation: 'bubble',
    imageUrl: 'https://loremflickr.com/400/300/chemistry,water'
  },
  {
    id: 'nacl',
    elements: ['Na', 'Cl'],
    equation: '2Na + Cl₂ → 2NaCl',
    result: 'Table Salt',
    explanation: 'Sodium (a soft metal) and Chlorine (a gas) combine to make the salt you put on your fries!',
    type: 'safe',
    animation: 'spark',
    imageUrl: 'https://loremflickr.com/400/300/chemistry,salt'
  },
  {
    id: 'co2',
    elements: ['C', 'O'],
    equation: 'C + O₂ → CO₂',
    result: 'Carbon Dioxide',
    explanation: 'Carbon and Oxygen make the gas that plants "breathe" in and we breathe out!',
    type: 'gas',
    animation: 'cloud',
    imageUrl: 'https://loremflickr.com/400/300/chemistry,smoke'
  },
  {
    id: 'mgo',
    elements: ['Mg', 'O'],
    equation: '2Mg + O₂ → 2MgO',
    result: 'Magnesium Oxide',
    explanation: 'When Magnesium burns in Oxygen, it creates a bright white light and a white powder!',
    type: 'explosive',
    animation: 'spark'
  },
  {
    id: 'fes',
    elements: ['Fe', 'S'],
    equation: 'Fe + S → FeS',
    result: 'Iron Sulfide',
    explanation: 'Iron and Sulfur mix to form a black solid. It\'s a classic chemistry experiment!',
    type: 'safe',
    animation: 'glow'
  },
  {
    id: 'hcl',
    elements: ['H', 'Cl'],
    equation: 'H₂ + Cl₂ → 2HCl',
    result: 'Hydrogen Chloride',
    explanation: 'Hydrogen and Chlorine make a strong acid. Be careful, it\'s very reactive!',
    type: 'gas',
    animation: 'cloud'
  },
  {
    id: 'lih',
    elements: ['Li', 'H'],
    equation: '2Li + H₂ → 2LiH',
    result: 'Lithium Hydride',
    explanation: 'Lithium and Hydrogen combine to make a material used in some batteries!',
    type: 'safe',
    animation: 'glow'
  },
  {
    id: 'cao',
    elements: ['Ca', 'O'],
    equation: '2Ca + O₂ → 2CaO',
    result: 'Quicklime',
    explanation: 'Calcium and Oxygen make Quicklime, which is used to make cement for buildings!',
    type: 'safe',
    animation: 'glow'
  },
  {
    id: 'al2o3',
    elements: ['Al', 'O'],
    equation: '4Al + 3O₂ → 2Al₂O₃',
    result: 'Aluminum Oxide',
    explanation: 'Aluminum and Oxygen form a tough layer that protects aluminum from rusting!',
    type: 'safe',
    animation: 'glow'
  },
  {
    id: 'cuo',
    elements: ['Cu', 'O'],
    equation: '2Cu + O₂ → 2CuO',
    result: 'Copper Oxide',
    explanation: 'When copper reacts with oxygen, it turns black. This is what happens to old pennies!',
    type: 'safe',
    animation: 'glow'
  },
  {
    id: 'sio2',
    elements: ['Si', 'O'],
    equation: 'Si + O₂ → SiO₂',
    result: 'Silicon Dioxide (Sand)',
    explanation: 'Silicon and Oxygen combine to make sand! It\'s also used to make glass.',
    type: 'safe',
    animation: 'glow'
  },
  {
    id: 'li2o',
    elements: ['Li', 'O'],
    equation: '4Li + O₂ → 2Li₂O',
    result: 'Lithium Oxide',
    explanation: 'Lithium reacts with oxygen to form a white powder. It\'s very reactive!',
    type: 'safe',
    animation: 'spark'
  },
  {
    id: 'kcl',
    elements: ['K', 'Cl'],
    equation: '2K + Cl₂ → 2KCl',
    result: 'Potassium Chloride',
    explanation: 'Potassium and Chlorine make a salt that is sometimes used as a salt substitute!',
    type: 'safe',
    animation: 'spark'
  }
];
