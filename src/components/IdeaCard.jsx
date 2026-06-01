import { Clock } from "lucide-react";
import FavoriteButton from "./FavoriteButton";

function IdeaCard({ idea, delay }) {
  return (
    <article
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-border/70
        bg-card
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
      style={{
        animationDelay: `${delay}ms`,
      }}
    >
      <header
        className={`
          bg-linear-to-bl
          ${idea.gradient}
          to-card
          p-5
        `}
      >
        <div className="flex items-start justify-between">
          <span className="text-5xl">
            {idea.emoji}
          </span>

          <FavoriteButton idea={idea} />
        </div>

        <h3 className="mt-4 text-xl font-extrabold leading-snug">
          {idea.title}
        </h3>
      </header>

      <div className="space-y-4 p-5">
        <p className="leading-7 text-foreground/85">
          {idea.description}
        </p>

        <div
          className="
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-muted
            px-3
            py-1.5
            text-xs
            font-semibold
            text-muted-foreground
          "
        >
          <Clock size={14} />
          {idea.duration}
        </div>

        <div
          className="
            rounded-2xl
            bg-tip
            p-4
            text-sm
            leading-7
            text-tip-foreground
          "
        >
          <span className="font-bold">
            💡 نکته:
          </span>{" "}
          {idea.tip}
        </div>
      </div>
    </article>
  );
}

export default IdeaCard;