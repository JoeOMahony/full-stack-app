import { useContext } from "react";
import { FavouritesContext } from "../../contexts/favouritesContext";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

// Based on addToFavorites.jsx from last assignment

const AddToFavouritesIcon = ({ aircraftId }) => {
    const { isFavourite, addToFavourites } = useContext(FavouritesContext);
    const favourite = isFavourite(aircraftId);

    const handleAddToFavorites = (e) => {
        e.preventDefault();
        addToFavourites(aircraftId);
    };

    return (
        <IconButton aria-label={favourite ? "remove from favourites" : "add to favourites"} onClick={handleAddToFavorites}>
            {favourite ? (
                <FavoriteIcon color="error" />) : (
                <FavoriteBorderIcon color="primary" />)}
        </IconButton>
    );
};

export default AddToFavouritesIcon;