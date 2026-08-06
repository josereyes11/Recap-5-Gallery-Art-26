import GlobalStyle from "../styles";
import Navigation from "@/components/Navigation";
import { useState } from "react";

export default function App({ Component, pageProps }) {
  const [favorites, setFavorites] = useState([]);
  const [comments, setComments] = useState([]);

  /*--function to check if artpiece is already in favorites--*/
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

  /*--function to handle comments --*/
  function handleAddComment(slug, commentText) {
    // Get the date + time
    const now = new Date();
    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();

    //add slug to comment to add unique identifier
    const newComment = {
      text: commentText,
      date: date,
      time: time,
      slug: slug,
    };

    // spread comment to new array
    return setComments([...comments, newComment]);
  }

  return (
    <>
      <GlobalStyle />
      <Component
        {...pageProps}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
        onAddComment={handleAddComment}
        comments={comments}
      />
      <Navigation />
    </>
  );
}
