import { existsSync } from "fs";
import path from "path";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "../context/LanguageContext";
import Publications from "./Publications";

test("shows expandable abstracts and PDF actions for all publications", () => {
  document.cookie = "preferred_lang=en; path=/";
  const { container } = render(
    <MemoryRouter initialEntries={["/en/bio/publications"]}>
      <LanguageProvider>
        <Publications />
      </LanguageProvider>
    </MemoryRouter>
  );

  const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
  expect(breadcrumb.querySelector('[aria-current="page"]')).toHaveTextContent(
    "Publications"
  );
  expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/en");

  const abstracts = container.querySelectorAll("details.publication-card__abstract");
  expect(abstracts).toHaveLength(42);
  expect(Array.from(abstracts).every((abstract) => abstract.open)).toBe(true);
  expect(abstracts[0].querySelector("p")).toHaveTextContent(
    "We present an exploratory, special-function-parameterized reduced-order modeling pipeline"
  );
  expect(abstracts[2].querySelector("p")).toHaveTextContent(
    "We introduce a proof-first formalism for adaptive systems"
  );
  expect(abstracts[21].querySelector("p")).toHaveTextContent(
    "We develop a complete mathematical theory of adaptive systems"
  );
  expect(abstracts[28].querySelector("p")).toHaveTextContent(
    "We develop a formal theory of multi-scale adaptive systems using renormalization"
  );
  expect(abstracts[37].querySelector("p")).toHaveTextContent(
    "We extend the theory of adaptive systems to multiple interacting agents"
  );
  expect(abstracts[0].querySelector("summary")).toHaveTextContent("Collapse");
  fireEvent.click(abstracts[0].querySelector("summary"));
  expect(abstracts[0].open).toBe(false);
  expect(abstracts[0].querySelector("summary")).toHaveTextContent("Expand");
  fireEvent.click(abstracts[0].querySelector("summary"));
  expect(abstracts[0].open).toBe(true);
  expect(abstracts[0].querySelector("summary")).toHaveTextContent("Collapse");
  fireEvent.click(screen.getByRole("button", { name: "Collapse all" }));
  expect(Array.from(abstracts).every((abstract) => !abstract.open)).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Expand all" }));
  expect(Array.from(abstracts).every((abstract) => abstract.open)).toBe(true);

  const entries = screen.getAllByRole("heading", { level: 3 });
  expect(entries).toHaveLength(42);
  expect(new Set(entries.map((entry) => entry.textContent)).size).toBe(42);
  const cards = container.querySelectorAll(".publication-card");
  expect(cards).toHaveLength(42);
  cards.forEach((card) => {
    expect(card.querySelector(".grid")).toHaveClass(
      "md:grid-cols-[minmax(0,1fr)_15rem]"
    );
    expect(card.querySelectorAll("a[download]")).toHaveLength(1);
    expect(card.querySelectorAll('a[target="_blank"]')).toHaveLength(1);
  });
  expect(entries[2]).toHaveTextContent("Constitutional Geometry of Adaptive Systems");
  expect(entries[21]).toHaveTextContent("Adaptive Systems: A Complete Theory");
  expect(entries[37]).toHaveTextContent("Multi-Agent Adaptive Systems");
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
  expect(downloads[21]).toHaveAttribute(
    "href",
    "/docs/pdf/42%20manuscripts/Toward%20a%20General%20Theory%20of%20Adaptive%20Systems.pdf"
  );
  expect(downloads[37]).toHaveAttribute(
    "href",
    "/docs/pdf/42%20manuscripts/multi%20agent%20adaptive%20systems.pdf"
  );
  downloads.forEach((download, index) => {
    const href = download.getAttribute("href");
    expect(href).toMatch(/^\/docs\/pdf\/42%20manuscripts\//);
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
    <MemoryRouter initialEntries={["/fa/bio/publications"]}>
      <LanguageProvider>
        <Publications />
      </LanguageProvider>
    </MemoryRouter>
  );

  const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
  expect(breadcrumb.querySelector('[aria-current="page"]')).toHaveTextContent(
    "منتشرات"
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
  expect(screen.getByRole("button", { name: "گسترش همه" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "بستن همه" })).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: /Contact us/i })).not.toBeInTheDocument();
  expect(screen.getAllByRole("link", { name: "دانلود PDF" })).toHaveLength(42);
  expect(screen.getAllByRole("link", { name: "مشاهده" })).toHaveLength(42);
  expect(document.documentElement).toHaveAttribute("dir", "rtl");
});
