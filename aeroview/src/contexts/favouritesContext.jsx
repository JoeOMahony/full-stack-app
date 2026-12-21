import React, { useState } from "react";
import { createContext, useContext } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "./authContext";
import { getFavourites, addFavourite, removeFavourite, updateFavourites } from "../api/aeroview-api";

// This page is based on moviesContext from last assignment

// eslint-disable-next-line react-refresh/only-export-components
export const FavouritesContext = React.createContext(null);

const FavouritesContextProvider = (props) => {
    /*
    The App component composes (i.e. fills) the MoviesContextProvider with the rest of our components. 
    All components can potentially access the values in the context, subject to a small code addition.
    For example, the Home page and Favourites page will be able to access the favourites list.
  
    */
    const { isAuthenticated } = useContext(AuthContext);
    const queryClient = useQueryClient();
    const [userActionError, setUserActionError] = useState(null); // holds user action error mesages (like the endpoint responding with an error message when failing to add an aircraft to favourites)

    const { data: favourites = [], error, isPending, isError } = useQuery({
        queryKey: ["favourites"],
        queryFn: getFavourites,
        enabled: isAuthenticated, // only fetch favourites if user is authenticated
    });

    const isFavourite = (aircraftId) => {
        for (const aircraft of favourites) {
            if (aircraft._id === aircraftId) {
                return true;
            }
        }
        return false;
    };
    
    const addToFavourites = async (aircraftId) => {
        try {
          setUserActionError(null);
          const updated = isFavourite(aircraftId) ? await removeFavourite(aircraftId) : await addFavourite(aircraftId);
          queryClient.setQueryData(["favourites"], updated);
        } catch (err) {
          setUserActionError(err.message);
        }
      };

    const removeFromFavourites = async (aircraftId) => {
        try {
          setUserActionError(null);
          const updated = await removeFavourite(aircraftId);
          queryClient.setQueryData(["favourites"], updated);
        } catch (err) {
          setUserActionError(err.message);
        }
      };

    const updateFavouritesList = async (aircraftIds) => {
        try {
          setUserActionError(null);
          const updated = await updateFavourites(aircraftIds);
          queryClient.setQueryData(["favourites"], updated);
        } catch (err) {
          setUserActionError(err.message);
        }
      };
    
    return (
        <FavouritesContext.Provider
            value={{
                favourites,
                isFavourite,
                isPending,
                isError,
                error,
                userActionError,
                clearUserActionError: () => setUserActionError(null),
                addToFavourites,
                removeFromFavourites,
                updateFavouritesList
            }}
        >
            {props.children}
        </FavouritesContext.Provider>
    );
};

export default FavouritesContextProvider;
