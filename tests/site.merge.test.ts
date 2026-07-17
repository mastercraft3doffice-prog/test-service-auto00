import assert from "node:assert/strict";
import test from "node:test";

import { deepMerge } from "../client/src/config/site.merge.ts";

test("combină recursiv obiectele fără a pierde proprietățile de bază", () => {
  const base = {
    company: { name: "Bază", tagline: "Text de bază" },
    sections: { hero: true, gallery: false },
  };
  const override = {
    company: { tagline: "Text suprascris" },
    sections: { gallery: true },
  };

  assert.deepEqual(deepMerge(base, override), {
    company: { name: "Bază", tagline: "Text suprascris" },
    sections: { hero: true, gallery: true },
  });
});

test("înlocuiește integral tablourile în loc să le concateneze", () => {
  const base = {
    layoutOrder: ["hero", "services", "contact"],
    navigation: [
      { section: "services", label: "Servicii" },
      { section: "contact", label: "Contact" },
    ],
  };
  const override = {
    layoutOrder: ["hero", "about", "contact"],
    navigation: [{ section: "about", label: "Despre" }],
  };

  assert.deepEqual(deepMerge(base, override), override);
});

test("acceptă false, șirul gol și tabloul gol ca suprascrieri explicite", () => {
  const base = {
    enabled: true,
    text: "Valoare",
    items: ["element"],
  };
  const override = {
    enabled: false,
    text: "",
    items: [],
  };

  assert.deepEqual(deepMerge(base, override), override);
});

test("ignoră proprietățile cu valoarea undefined", () => {
  const base = {
    company: { name: "Nume de bază", tagline: "Text de bază" },
  };
  const override = {
    company: { name: undefined, tagline: "Text suprascris" },
  };

  assert.deepEqual(deepMerge(base, override), {
    company: { name: "Nume de bază", tagline: "Text suprascris" },
  });
});

test("respinge valoarea null", () => {
  assert.throws(
    () => deepMerge({ company: {} }, { company: null }),
    /valoarea null nu este permisă/,
  );
});
