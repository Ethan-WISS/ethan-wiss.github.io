// Tag → icône Simple Icons (CC0) dans public/icons. Ajouter une entrée pour afficher un logo dans un tag.
const slugs: Record<string, string> = {
  C: 'c',
  'C++': 'cplusplus',
  Python: 'python',
  JavaScript: 'javascript',
  'HTML / CSS': 'html5',
  Rust: 'rust',
  JSX: 'react',
  Flask: 'flask',
  Tauri: 'tauri',
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const iconStyle = (tag: string) => slugs[tag] && `--icon: url('${base}/icons/${slugs[tag]}.svg')`;
