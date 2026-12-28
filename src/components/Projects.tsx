import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import SectionTitle from "./SectionTitle";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "./ui/card";

export type Project = {
  title: string;
  tech: string;
  description?: string;
  link?: string;
  problem?: string;
  decision?: string;
  tradeoff?: string;
  reach?: string;
  result?: string;
};

const caseParts = [
  ["problem", "Problem"],
  ["decision", "Decision"],
  ["tradeoff", "Trade-off"],
  ["reach", "Reach"],
  ["result", "Result"],
] as const;

const Projects = ({ projects }: { projects: Project[] }) => (
  <section>
    <SectionTitle title="Architecture Case Studies" icon={Layers} subtitle="The technical calls I made, and what came of them." />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className={
            project.problem
              ? "md:col-span-2 lg:col-span-3"
              : "transition-transform hover:scale-[1.02]"
          }
        >
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-foreground">
                {project.title}
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                {project.tech}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {project.problem ? (
                <dl className="space-y-3 mb-4">
                  {caseParts.map(([key, label]) =>
                    project[key] ? (
                      <div key={key} className="sm:flex sm:gap-4">
                        <dt className="sm:w-24 sm:shrink-0 text-sm font-semibold text-foreground">
                          {label}
                        </dt>
                        <dd className="text-muted-foreground">{project[key]}</dd>
                      </div>
                    ) : null
                  )}
                </dl>
              ) : (
                <p className="text-muted-foreground mb-4">{project.description}</p>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium"
                >
                  View Project
                </a>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Projects;
