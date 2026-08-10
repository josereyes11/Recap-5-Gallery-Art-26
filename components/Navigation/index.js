import Link from "next/link";
import styled from "styled-components";
import { useRouter } from "next/router";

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
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: #421010;
  font-weight: ${(props) => (props.$active ? "bold" : "normal")};
`;

export default function Navigation() {
  const router = useRouter();
  return (
    <nav>
      <NavigationBarInternLayout>
        <li>
          <StyledLink href="/" $active={router.pathname === "/"}>
            EXHIBIT B
          </StyledLink>
        </li>
        <li>
          <StyledLink
            href="/gallery"
            $active={router.pathname.startsWith("/gallery")}
          >
            Explore the gallery
          </StyledLink>
        </li>
        <li>
          <StyledLink
            href="/favorites"
            $active={router.pathname === "/favorites"}
          >
            Favorites
          </StyledLink>
        </li>
      </NavigationBarInternLayout>
    </nav>
  );
}
