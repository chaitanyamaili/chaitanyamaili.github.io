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

test("cv.json shows one entry per company, with promotions", () => {
  const cv = JSON.parse(read("cv.json"))
  expect(cv.workExperience.map((j: any) => `${j.company} | ${j.title} | ${j.dates} | ${j.promotion ?? ""}`)).toEqual([
    "Pantheon.io | Staff Software Engineer | Jun 2022 - Present | Promoted from Senior Software Engineer in April 2025",
    "Mindtree | Technical Architect | Jun 2018 - May 2022 | Promoted from Technical Lead in July 2021",
    "Adways Innovations India | Tech Lead | Aug 2016 - Apr 2018 | ",
    "HomeLane | Senior Software Engineer | Feb 2015 - Aug 2016 | ",
    "ZipDial Mobile Solution | Senior Software Engineer | Apr 2014 - Jan 2015 | ",
    "StrApp Business Solution Pvt Ltd | Senior Software Engineer | Mar 2011 - Apr 2014 | ",
    "Snyxius | PHP Developer | Jun 2010 - Mar 2011 | ",
    "PRED Solutions | Web Developer | Jul 2009 - Jun 2010 | ",
  ])
})

test("resume.html stays readable to applicant tracking systems", () => {
  const cv = read("resume.html")
  expect(cv).not.toMatch(/letter-spacing:\s*0?\.[1-9]|letter-spacing:\s*[1-9]/)
  expect(cv).not.toContain('class="two-col"')
  expect(cv).not.toContain("Experience (continued)")
  expect(cv).toContain("<h2>Projects</h2>")
  expect(cv).toContain("Bachelor of Engineering (B.E.)")
  expect(cv).toContain("Senior Staff / Principal Software Engineer")
  expect(cv).toContain("<title>Chaitanya-Maili-Resume</title>")
  for (const k of ["Microservices", "REST APIs", "Infrastructure as Code", "CI/CD"]) {
    expect(cv).toContain(k)
  }
})

test.each(["resume.html", "index.html", "cv.json"])("%s publishes no phone number", (f) => {
  expect(read(f)).not.toMatch(/\+91[\s-]*\d{5}[\s-]*\d{5}/)
})
