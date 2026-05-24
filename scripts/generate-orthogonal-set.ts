const key = process.env.OPENAI_API_KEY ?? "";
if (!key || key.startsWith("missing-") || key.includes("configure-openai")) {
  console.error("Refusing to queue test generations: OPENAI_API_KEY is missing or still set to the placeholder in .env.production.");
  process.exit(2);
}

const pages: Array<{ kind: string; title: string; url: string; category: string }> = [
  { kind: "person", title: "Ada Lovelace", url: "https://en.wikipedia.org/wiki/Ada_Lovelace", category: "person" },
  { kind: "place", title: "Grand Canyon", url: "https://en.wikipedia.org/wiki/Grand_Canyon", category: "place" },
  { kind: "tool", title: "Printing press", url: "https://en.wikipedia.org/wiki/Printing_press", category: "technology" },
  { kind: "event", title: "French Revolution", url: "https://en.wikipedia.org/wiki/French_Revolution", category: "event" },
  { kind: "idea", title: "Bayesian inference", url: "https://en.wikipedia.org/wiki/Bayesian_inference", category: "math" },
  { kind: "formula", title: "Pythagorean theorem", url: "https://en.wikipedia.org/wiki/Pythagorean_theorem", category: "math" },
  { kind: "story", title: "Little Red Riding Hood", url: "https://en.wikipedia.org/wiki/Little_Red_Riding_Hood", category: "culture" },
  { kind: "species", title: "Blue whale", url: "https://en.wikipedia.org/wiki/Blue_whale", category: "nature" },
  { kind: "fashion item", title: "Little black dress", url: "https://en.wikipedia.org/wiki/Little_black_dress", category: "culture" },
  { kind: "song", title: "Bohemian Rhapsody", url: "https://en.wikipedia.org/wiki/Bohemian_Rhapsody", category: "culture" },
  { kind: "route/network", title: "Silk Road", url: "https://en.wikipedia.org/wiki/Silk_Road", category: "event" },
  { kind: "science concept", title: "Quantum entanglement", url: "https://en.wikipedia.org/wiki/Quantum_entanglement", category: "science" },
  { kind: "building", title: "Eiffel Tower", url: "https://en.wikipedia.org/wiki/Eiffel_Tower", category: "architecture" },
  { kind: "food", title: "Sushi", url: "https://en.wikipedia.org/wiki/Sushi", category: "food" },
  { kind: "sport", title: "Association football", url: "https://en.wikipedia.org/wiki/Association_football", category: "sports" },
  { kind: "process", title: "Photosynthesis", url: "https://en.wikipedia.org/wiki/Photosynthesis", category: "science" },
  { kind: "technology/currency", title: "Bitcoin", url: "https://en.wikipedia.org/wiki/Bitcoin", category: "technology" },
  { kind: "game", title: "Chess", url: "https://en.wikipedia.org/wiki/Chess", category: "sports" },
  { kind: "art movement", title: "Impressionism", url: "https://en.wikipedia.org/wiki/Impressionism", category: "culture" },
  { kind: "classification system", title: "Periodic table", url: "https://en.wikipedia.org/wiki/Periodic_table", category: "science" },
];

for (const page of pages) {
  const res = await fetch("http://127.0.0.1/generate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ url: page.url, category: page.category }),
  });
  const text = await res.text();
  console.log(JSON.stringify({ status: res.status, kind: page.kind, title: page.title, category: page.category, response: text }));
  if (!res.ok) process.exitCode = 1;
  await new Promise((resolve) => setTimeout(resolve, 500));
}
