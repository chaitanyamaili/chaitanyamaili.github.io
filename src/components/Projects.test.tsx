import { render, screen } from "@testing-library/react"
import Projects from "./Projects"

test("renders a case study with its labelled parts", () => {
  render(<Projects projects={[{ title: "FS", tech: "Go", problem: "p1", decision: "d1", tradeoff: "t1", reach: "r1", result: "o1" }]} />)
  for (const label of ["Problem", "Decision", "Trade-off", "Reach", "Result"]) {
    expect(screen.getByText(label)).toBeInTheDocument()
  }
})

test("omits the label of a missing part", () => {
  render(<Projects projects={[{ title: "FS", tech: "Go", problem: "p1" }]} />)
  expect(screen.getByText("Problem")).toBeInTheDocument()
  expect(screen.queryByText("Result")).not.toBeInTheDocument()
})

test("keeps the plain card for a project without case fields", () => {
  render(<Projects projects={[{ title: "Blog", tech: "Astro", description: "plain text" }]} />)
  expect(screen.getByText("plain text")).toBeInTheDocument()
  expect(screen.queryByText("Problem")).not.toBeInTheDocument()
})
