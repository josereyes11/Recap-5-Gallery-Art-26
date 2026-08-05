import GlobalStyle from "../styles";
import Navigation from "@/components/Navigation";
import { useState } from "react";

export default function App({ Component, pageProps }) {
  const [favorites, setFavorites] = useState([]);

  //function to check if artpiece is already in favorites

  function handleToggleFavorite(slug) {
    // check via 'slug' if art is included in favorites already:
    const isAlreadyFavorite = favorites.includes(slug);

    if (isAlreadyFavorite) {
      //keep everything in favorites that ISN'T this 'slug'
      setFavorites(favorites.filter((fav) => fav !== slug));
    } else {
      // keep everything (...favorites) and add the new 'slug'
      setFavorites([...favorites, slug]);
    }
  }

  return (
    <>
      <GlobalStyle />
      <Component
        {...pageProps}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
      />
      <Navigation />
    </>
  );
}
