import SkillPile from "../SkillPile";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <h2 className="display text-5xl md:text-7xl">Skills</h2>
      <p className="mt-5 max-w-[48ch] text-lg text-muted">
        What I work with. Pick a group to find it in the pile, or grab a tag and throw it.
      </p>
      <SkillPile />
    </section>
  );
}
