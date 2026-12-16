import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("muestra la trayectoria y permite consultar proyectos", () => {
  render(<App />);
  expect(screen.getByRole("heading", {name: "Daniel Ruiz Maroto"})).toBeVisible();
  expect(screen.getByText("Ver proyectos")).toHaveAttribute("href", "#proyectos");
  const title = screen.getByText("Reservas y chat");
  fireEvent.click(title);
  expect(title.closest("details")).toHaveAttribute("open");
});

test("recupera los diez proyectos con captura y enlace", () => {
  render(<App />);
  const button = screen.getByRole("button", {name: "Ver los 10 proyectos"});
  fireEvent.click(button);
  expect(screen.getAllByRole("link", {name: /^Abrir /})).toHaveLength(10);
  expect(screen.getAllByRole("img", {name: /^Captura de /})).toHaveLength(10);
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-expanded", "false");
});
test("filtra proyectos y mantiene el filtro al cambiar de idioma", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", {name:"React"}));
  expect(screen.getAllByRole("link", {name:/^Abrir /})).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", {name:"Switch to English"}));
  expect(screen.getAllByRole("link", {name:/^Open /})).toHaveLength(2);
  expect(document.documentElement.lang).toBe("en");
  fireEvent.click(screen.getByRole("button", {name:"Cambiar a español"}));
});

test("links to both current CVs in both languages", () => {
  render(<App />);
  const es = "CV-Daniel-Ruiz-Maroto-ES.pdf";
  const en = "CV-Daniel-Ruiz-Maroto-EN.pdf";
  expect(screen.getByRole("link", {name: /Descargar CV.*castellano/})).toHaveAttribute("href", "/" + es);
  expect(screen.getByRole("link", {name: /Descargar CV.*castellano/})).toHaveAttribute("download");
  expect(screen.getByRole("link", {name: /Descargar CV.*ingl/})).toHaveAttribute("href", "/" + en);
  fireEvent.click(screen.getByRole("button", {name: "Switch to English"}));
  expect(screen.getByRole("link", {name: /Download CV.*Spanish/})).toHaveAttribute("href", "/" + es);
  expect(screen.getByRole("link", {name: /Download CV.*English/})).toHaveAttribute("href", "/" + en);
  expect(screen.getByText("Until June 2023")).toBeVisible();
  fireEvent.click(screen.getByRole("button", {name: /Cambiar a espa/}));
});
