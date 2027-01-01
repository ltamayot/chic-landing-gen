import posts from "virtual:blog-posts";

const MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export const blogPosts = posts;

export const getPost = (slug?: string) => blogPosts.find((post) => post.slug === slug);

/** "2024-11-05T08:00:00-05:00" -> "5 de Noviembre, 2024" */
export const formatDate = (isoDate: string) => {
  const [year, month, day] = isoDate.slice(0, 10).split("-").map(Number);
  return `${day} de ${MONTHS[month - 1]}, ${year}`;
};
