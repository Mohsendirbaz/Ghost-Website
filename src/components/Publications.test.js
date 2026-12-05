import { existsSync } from "fs";
import path from "path";
import { fireEvent, render, screen } from "@testing-library/react";
import { LanguageProvider } from "../context/LanguageContext";
import Publications from "./Publications";

test("shows expandable abstracts and PDF actions for all publications", () => {
  document.cookie = "preferred_lang=en; path=/";
  const { container } = render(
    <LanguageProvider>
      <Publications />
    </LanguageProvider>
  );

  const abstracts = container.querySelectorAll("details.publication-card__abstract");
  expect(abstracts).toHaveLength(42);
  expect(Array.from(abstracts).every((abstract) => abstract.open)).toBe(true);
  expect(abstracts[0].querySelector("p")).toHaveTextContent(
    "We present an exploratory, special-function-parameterized reduced-order modeling pipeline"
  );
  expect(abstracts[2].querySelector("p")).toHaveTextContent(
    "We introduce a proof-first formalism for adaptive systems"
  );
  expect(abstracts[0].querySelector("summary")).toHaveTextContent("Collapse");
  fireEvent.click(abstracts[0].querySelector("summary"));
  expect(abstracts[0].open).toBe(false);
  expect(abstracts[0].querySelector("summary")).toHaveTextContent("Expand");
  fireEvent.click(abstracts[0].querySelector("summary"));
  expect(abstracts[0].open).toBe(true);
  expect(abstracts[0].querySelector("summary")).toHaveTextContent("Collapse");

  const entries = screen.getAllByRole("heading", { level: 3 });
  expect(entries).toHaveLength(42);
  expect(entries[2]).toHaveTextContent("Constitutional Geometry of Adaptive Systems");
  expect(screen.getByText(
    "A Formal Theory of Admissibility, State, Evidence, and Governed Transformation"
  )).toHaveClass("text-foreground");
  expect(screen.queryByRole("link", { name: /Contact us/i })).not.toBeInTheDocument();
  expect(screen.queryByText("PDF coming soon")).not.toBeInTheDocument();
  const downloads = screen.getAllByRole("link", { name: "Download PDF" });
  const views = screen.getAllByRole("link", { name: "View" });
  expect(downloads).toHaveLength(42);
  expect(views).toHaveLength(42);
  expect(new Set(downloads.map((link) => link.getAttribute("href"))).size).toBe(42);
  downloads.forEach((download, index) => {
    const href = download.getAttribute("href");
    const decodedPath = decodeURIComponent(href).replace(/^\/docs\//, "docs/");
    const localPath = path.join(process.cwd(), "public", decodedPath);
    expect(existsSync(localPath)).toBe(true);
    expect(download).toHaveAttribute("download", path.basename(localPath));
    expect(views[index]).toHaveAttribute("href", href);
    expect(views[index]).toHaveAttribute("target", "_blank");
  });
});

test("renders Persian titles and subtitles for every publication in Farsi mode", () => {
  document.cookie = "preferred_lang=fa; path=/";
  const { container } = render(
    <LanguageProvider>
      <Publications />
    </LanguageProvider>
  );

  const containsPersian = (text) => /[\u0600-\u06FF]/.test(text);
  const titles = screen.getAllByRole("heading", { level: 3 });
  const subtitles = container.querySelectorAll(".publication-card__subtitle");

  expect(titles).toHaveLength(42);
  expect(titles.every((title) => containsPersian(title.textContent))).toBe(true);
  expect(subtitles).toHaveLength(42);
  expect(
    Array.from(subtitles).every((subtitle) => containsPersian(subtitle.textContent))
  ).toBe(true);
  expect(screen.queryByRole("link", { name: /Contact us/i })).not.toBeInTheDocument();
  expect(screen.getAllByRole("link", { name: "دانلود PDF" })).toHaveLength(42);
  expect(screen.getAllByRole("link", { name: "مشاهده" })).toHaveLength(42);
  expect(document.documentElement).toHaveAttribute("dir", "rtl");
});
