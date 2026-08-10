import { createGlobalStyle } from "styled-components";

export default createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: ${(props) => props.theme.fontFamily};
    background-color: ${(props) => props.theme.background};
    color: ${(props) => props.theme.colors.text}
  }

  h1 {
    font-size: 14rem;
    text-transform: uppercase;
    line-height: 80%;
    font-family: ${(props) => props.theme.headingFontFamily};

    @media (max-width: 768px) {
        font-size: 3rem;
        margin-top: 80px;
        line-height: 90%;
      }
    }
`;
