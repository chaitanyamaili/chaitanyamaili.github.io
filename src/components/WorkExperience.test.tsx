import { render, screen } from "@testing-library/react"
import WorkExperience from "./WorkExperience"

const job = { title: "Staff", company: "Acme", dates: "2022 - Present", description: ["did"] }

test("shows the promotion line when a role has one", () => {
  render(<WorkExperience experiences={[{ ...job, promotion: "Promoted from Senior" }]} />)
  expect(screen.getByText("Promoted from Senior")).toBeInTheDocument()
})

test("renders no promotion line otherwise", () => {
  render(<WorkExperience experiences={[job]} />)
  expect(screen.queryByText(/Promoted/)).not.toBeInTheDocument()
})
