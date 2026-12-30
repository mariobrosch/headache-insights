import assert from "node:assert/strict";
import { test } from "node:test";
import { build } from "esbuild";

const { outputFiles } = await build({
  entryPoints: ["src/choices.ts"], bundle: true, write: false, format: "esm",
});
const { displayChoices, storedChoices, groups, regions } =
  await import("data:text/javascript;base64," + Buffer.from(outputFiles[0].contents).toString("base64"));

test("all wizard presets have English labels and round-trip in both languages", () => {
  for (const [field, choices] of Object.entries({ ...groups, location: Object.values(regions).flat() })) {
    for (const [value] of choices) {
      const english = displayChoices(field, value, "en");
      if (!["Stress", "Water", "Migraine", "Aura"].includes(value)) assert.notEqual(english, value);
      assert.equal(storedChoices(field, english, "en"), value);
      assert.equal(displayChoices(field, value, "nl"), value);
      assert.equal(storedChoices(field, value, "nl"), value);
    }
  }
});

test("comma-containing locations stay intact alongside free text", () => {
  const stored = "Achterhoofd links, Achterhoofd rechts\nmy own text";
  const shown = "Back of head, left, Back of head, right\nmy own text";
  assert.equal(displayChoices("location", stored, "en"), shown);
  assert.equal(storedChoices("location", shown, "en"), stored);
  assert.equal(displayChoices("notes", stored, "en"), stored);
  assert.equal(displayChoices("symptoms", "Misselijkheid, Water, Nekpijn later", "en"),
    "Nausea, Water, Nekpijn later");
});
