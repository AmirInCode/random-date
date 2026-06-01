import IdeaCard from "./IdeaCard";
import { ideas } from "../data/ideas";

function IdeasSection() {
  return (
    <section className="space-y-5">
      {ideas.map((idea, index) => (
        <IdeaCard
          key={idea.id}
          idea={idea}
          delay={index * 180}
        />
      ))}

      {/* <button
        className="
          w-full
          rounded-2xl
          border-2
          border-primary
          px-6
          py-3.5
          font-bold
          text-primary
          transition-all
          duration-200
          hover:bg-primary/5
          active:scale-[0.98]
        "
      >
        ایده‌های دیگه بده 🔄
      </button> */}
    </section>
  );
}

export default IdeasSection;