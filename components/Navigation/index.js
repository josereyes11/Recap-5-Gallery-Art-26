import Link from "next/link";
import styled from "styled-components";

const NavigationBarInternLayout = styled.ul`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  list-style: none;
  gap: 16px;
  margin-right: 16px;
  position: fixed;
  z-index: 10;
  top: 0;
  right: 0;
  a,
  a:visited,
  a:link {
    text-decoration: none;
    color: #421010;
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
          <Link href="/gallery">Explore the gallery</Link>
        </li>
        <li>
          <Link href="/favorites">Favorites</Link>
        </li>
      </NavigationBarInternLayout>
    </nav>
  );
}
