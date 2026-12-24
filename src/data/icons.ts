// Tag → icône dans public/icons (sans extension = .svg). Ajouter une entrée pour afficher un logo dans un tag.
// Sources : Simple Icons (CC0), Devicon (MIT) pour Unix, Tabler Icons (MIT) pour Pull requests et API REST.
const files: Record<string, string> = {
  C: 'c',
  'C++': 'cplusplus',
  Python: 'python',
  JavaScript: 'javascript',
  'HTML / CSS': 'html5',
  Rust: 'rust',
  JSX: 'react',
  Flask: 'flask',
  Tauri: 'tauri',
  mcfunction: 'minecraft',
  Minecraft: 'minecraft',
  Linux: 'linux',
  Unix: 'unix',
  Windows: 'windows',
  Git: 'git',
  GitHub: 'github',
  'GitHub Actions': 'githubactions',
  'Pull requests': 'pull-request',
  'API REST': 'api',
  Make: 'make',
  'Suite Microsoft 365': 'microsoftoffice',
  Photoshop: 'adobephotoshop',
  Lightroom: 'adobelightroom',
  GIMP: 'gimp',
  'DaVinci Resolve': 'davinciresolve',
  Filmora: 'wondersharefilmora',
  Blender: 'blender',
  Culler: 'culler.png',
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const iconStyle = (tag: string) => {
  const f = files[tag];
  return f && `--icon: url('${base}/icons/${f.includes('.') ? f : `${f}.svg`}')`;
};
