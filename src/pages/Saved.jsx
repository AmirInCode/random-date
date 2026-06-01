import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import IdeaCard from "../components/IdeaCard";

const Saved = () => {

    const { favorites } = useFavorites();

    if (favorites.length === 0) {
        return (
            <div
                className="text-center py-16 px-6 rounded-3xl border border-dashed border-border bg-card/60"
            >
                <div className="text-6xl mb-4">
                    💝
                </div>
                <p
                    className="text-foreground/80 text-base leading-8 mb-6">
                    هنوز ایده‌ای ذخیره نکردی! برو یه دیت بساز 🎲
                </p>
                <Link to="/"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-bold shadow-warm hover:brightness-110 transition">
                    رفتن به ایده‌ساز
                </Link>
            </div>
        );
    }


    return (
        <section className="space-y-4">
            {favorites.map((idea) => (
                <IdeaCard
                    key={idea.id}
                    idea={idea}
                />
            ))}
        </section>
    );
}

export default Saved;