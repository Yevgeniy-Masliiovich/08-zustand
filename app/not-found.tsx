import css from "./not-found.module.css";
import { Metadata } from "next";
const baseUrl = process.env.BASE_URL;

export default function NotFound() {
  return (
    <div className={css.container}>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>
        Sorry, the page you are looking for does not exist.
      </p>
    </div>
  );
}

export const metadata: Metadata = {
  title: "404 | Page Not Found",
  description: "This page doesn'n exist",
  openGraph: {
    title: "404 | Page Not Found",
    description: "This page doesn'n exist",
    url: baseUrl,
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "Note Hub Logo",
      },
    ],
  },
};
