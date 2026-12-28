import fs from "fs"

const read = (f: string) => fs.readFileSync(`public/${f}`, "utf8")

test("cv.json leads with four case studies", () => {
  const cv = JSON.parse(read("cv.json"))
  expect(cv.title).toBe("Staff Software Engineer | Platform Architecture | Distributed Systems & Cloud Native")
  expect(cv.projects.slice(0, 4).every((p: any) => p.problem && p.decision && p.tradeoff && p.reach && p.result)).toBe(true)
})

test.each(["resume.html", "index.html"])("%s drops the manager headline", (f) => {
  expect(read(f)).not.toMatch(/Engineering Manager (&nbsp;)?·/)
})
