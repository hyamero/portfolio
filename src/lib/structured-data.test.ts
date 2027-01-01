import { describe, expect, test } from "bun:test";

import { siteConfig } from "./site";
import { jsonLd, structuredData } from "./structured-data";

const graph = structuredData()["@graph"];
const byType = (type: string) => graph.find((node) => node["@type"] === type)!;

describe("structuredData", () => {
  test("makes the home page the profile of one person", () => {
    const person = byType("Person");
    expect(byType("ProfilePage")).toMatchObject({ url: siteConfig.url, mainEntity: { "@id": person["@id"] } });
    expect(byType("WebSite")).toMatchObject({ publisher: { "@id": person["@id"] } });
    expect(person).toMatchObject({ name: siteConfig.name, jobTitle: siteConfig.role, url: siteConfig.url });
  });
});

describe("jsonLd", () => {
  test("escapes < so a value can't close the script tag", () => {
    const out = jsonLd({ name: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("<");
    expect(JSON.parse(out)).toEqual({ name: "</script><script>alert(1)</script>" });
  });
});
