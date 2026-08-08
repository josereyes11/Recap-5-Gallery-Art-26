import GlobalStyle from "../styles";
import Navigation from "@/components/Navigation";
import useLocalStorageState from "use-local-storage-state";
import { ThemeProvider } from "styled-components";
import theme from "@/theme";

export default function App({ Component, pageProps }) {
  const [favorites, setFavorites] = useLocalStorageState("favorites", {
    defaultValue: [],
  });

  const [comments, setComments] = useLocalStorageState("comments", {
    defaultValue: [],
  });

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
  function handleAddComment(slug, userName, commentText) {
    // Get the date + time
    const now = new Date();
    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();

    //add slug to comment to add unique identifier
    const newComment = {
      user: userName,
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
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <Navigation />
        <Component
          {...pageProps}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onAddComment={handleAddComment}
          comments={comments}
        />
      </ThemeProvider>
    </>
  );
}
