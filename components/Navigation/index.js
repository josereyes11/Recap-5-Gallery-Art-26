import Link from "next/link";
import styled from "styled-components";

const NavigationBarInternLayout = styled.ul`
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  list-style: none;

  a {
    text-decoration: none;
  }
`;

export default function Navigation() {
  return (
    <nav>
      <NavigationBarInternLayout>
        <li>
          <Link href="/">EXHIBIT B</Link>
        </li>
        <li>
          <Link href="/gallery">Gallery</Link>
        </li>
        <li>
          <Link href="/favorites">Favorites</Link>
        </li>
      </NavigationBarInternLayout>
    </nav>
  );
}
