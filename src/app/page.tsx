import { Home } from "@/sections/home";
import { About } from "@/sections/about";
import { Experience } from "@/sections/experience";
import { Projects } from "@/sections/projects";
import { Currently } from "@/sections/currently";
import { Resume } from "@/sections/resume";
import { Hobbies } from "@/sections/hobbies";
import { Goals } from "@/sections/goals";

export default function Page() {
  return (
    <>
      <Home />
      <About />
      <Experience />
      <Projects />
      <Currently />
      <Resume />
      <Hobbies />
      <Goals />
    </>
  );
}
