import { Heart } from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";

function FavoriteButton({ idea }) {
  const {
    toggleFavorite,
    isFavorite,
  } = useFavorites();

  const favorite = isFavorite(idea.id);

  return (
    <button
      onClick={() =>
        toggleFavorite(idea)
      }
      className="
        p-2
        rounded-full
        bg-card/80
        hover:bg-card
        transition-all
      "
    >
      <Heart
        className={
          favorite
            ? "fill-red-500 text-red-500"
            : "text-muted-foreground"
        }
      />
    </button>
  );
}

export default FavoriteButton;