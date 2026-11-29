import { describe, expect, it } from "vitest";
import { getLibraryChapter, getLibraryProvince } from "@/content/library";
import { chapterStructuredData, courseStructuredData, jsonLdString } from "./libraryStructuredData";
import { site } from "@/content/site";

describe("SEO-4 — library structured data", () => {
  const province = getLibraryProvince("alberta")!;
  const found = getLibraryChapter("alberta", "math-7", "integers")!;

  it("course page: breadcrumb + free Course, in the page's language", () => {
    const [crumbs, course] = courseStructuredData("fr", province, found.course) as unknown as [{ itemListElement: { item: string }[] }, Record<string, unknown>];
    expect(crumbs.itemListElement.map((i) => i.item)).toEqual([`${site.url}/fr/resources/library`, `${site.url}/fr/resources/library/alberta`, `${site.url}/fr/resources/library/alberta/math-7`]);
    expect(course["@type"]).toBe("Course");
    expect(course.isAccessibleForFree).toBe(true);
    expect(course.inLanguage).toBe("fr-CA");
    expect(course).not.toHaveProperty("aggregateRating");
  });

  it("chapter page: breadcrumb ends on the chapter and the resource belongs to its course", () => {
    const [crumbs, resource] = chapterStructuredData("en", province, found.course, found.chapter) as unknown as [{ itemListElement: { position: number }[] }, Record<string, unknown>];
    expect(crumbs.itemListElement).toHaveLength(4);
    expect(resource["@type"]).toBe("LearningResource");
    expect((resource.isPartOf as { url: string }).url).toBe(`${site.url}/en/resources/library/alberta/math-7`);
  });

  it("escapes < so the JSON can never close its script tag", () => {
    expect(jsonLdString({ a: "</script>" })).not.toContain("</script>");
  });
});
