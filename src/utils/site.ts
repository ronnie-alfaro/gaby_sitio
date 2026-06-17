export const site = {
  name: "Gabriela Jimenez Psicologia",
  professionalName: "Gabriela Jimenez",
  title: "Psicologa",
  url: "https://gabrielajimenezpsicologia.com",
  description:
    "Terapia para mujeres que quieren recuperar libertad emocional despues de abuso emocional, manipulacion, relaciones toxicas y codependencia.",
  phone: "+502 0000 0000",
  whatsapp: "https://wa.me/50200000000",
  instagram: "https://www.instagram.com/",
  address: "Ciudad de Guatemala, Guatemala",
};

type NavLink = {
  href: string;
  label: string;
};

type NavGroup = {
  label: string;
  children: NavLink[];
};

export const navItems: Array<NavLink | NavGroup> = [
  { href: "/", label: "Inicio" },
  { href: "/about", label: "Sobre Gabriela" },
  { href: "/services", label: "Servicios" },
  {
    label: "Cuestionarios",
    children: [{ href: "/cuestionarios/abuso-emocional", label: "Abuso emocional" }],
  },
  { href: "/emotional-abuse", label: "Abuso emocional" },
  { href: "/codependency", label: "Dependencia emocional" },
  { href: "/addiction", label: "Adicciones" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contacto" },
];

export function canonical(pathname = "/") {
  return new URL(pathname, site.url).toString();
}

export function readingTime(body = "") {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}
