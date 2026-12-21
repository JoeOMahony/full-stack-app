import { useContext } from "react";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import { MoviesContext } from "../../contexts/moviesContext";
import { FavouritesContext } from "../../contexts/favouritesContext";

const RemoveFromFavoritesIcon = ({ aircraftId }) => {
  const { removeFromFavourites } = useContext(FavouritesContext);

  const handleRemoveFromFavorites = (e) => {
    e.preventDefault();
    removeFromFavourites(aircraftId);
  };

  return (
    <IconButton
      aria-label="remove from favorites"
      onClick={handleRemoveFromFavorites}
      title="Remove from favourites"
    >
      <DeleteIcon color="error" />
    </IconButton>
  );
};

export default RemoveFromFavoritesIcon;