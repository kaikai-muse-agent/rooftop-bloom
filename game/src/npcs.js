// Neighbours of ROOFTOP BLOOM: the eight named faces behind the request
// board. Each has a house, a favourite crop and a line of dialogue; the
// board is their voice in the garden, and the rating system is theirs too.
// Names, faces and lines are all original to this game.
export const NPCS = [
  { id: 'lin', name: 'Lin the Florist', role: 'Florist', fav: 'rose', color: '#e86a92', line: 'A garden without flowers is just a field with ambition.' },
  { id: 'bao', name: 'Chef Bao', role: 'Cook', fav: 'pumpkin', color: '#e87a1e', line: 'Give me a pumpkin and I will feed the whole lane.' },
  { id: 'chen', name: 'Mrs. Chen', role: 'Neighbour', fav: 'tomato', color: '#d93a5e', line: 'My grandson says your tomatoes taste like summer itself.' },
  { id: 'wu', name: 'Old Mr. Wu', role: 'Retired teacher', fav: 'strawberry', color: '#7a6a9a', line: 'My wife and I share one strawberry each morning. It is our ritual.' },
  { id: 'mei', name: 'Auntie Mei', role: 'Herbalist', fav: 'lavender', color: '#8a6fd9', line: 'Lavender on the sill and the whole house sleeps better.' },
  { id: 'hao', name: 'Kid Hao', role: 'Schoolboy', fav: 'corn', color: '#3f9142', line: 'When the corn is taller than me I get to climb the fence!' },
  { id: 'song', name: 'Baker Song', role: 'Baker', fav: 'blueberry', color: '#3a5ad9', line: 'Blueberry tarts sell out by nine. Bring me more.' },
  { id: 'an', name: 'Teacher An', role: 'Teacher', fav: 'sunflower', color: '#e8a34c', line: 'A sunflower on the sill and the children sit up straighter.' },
];

export function npcById(id) {
  return NPCS.find((n) => n.id === id);
}
