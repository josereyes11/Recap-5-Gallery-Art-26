import styled from "styled-components";

const StyledFormComment = styled.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: start;
  width: 600px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const StyledCommentHeader = styled.h3`
  font-weight: bold;
`;

const StyledInput = styled.input`
  width: 400px;
  height: 100px;
  background-color: #f5f5f5;
  border: none;
  border-radius: 8px;
  padding: 16px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const StyledInputName = styled.input`
  width: 400px;
  height: 32px;
  background-color: #f5f5f5;
  border: none;
  border-radius: 8px;
  padding: 16px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;
const StyledButton = styled.button`
  width: max-content;
  padding: 8px;
`;

export default function CommentForm({ onSubmitComment }) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    onSubmitComment(data.userName, data.comment);
    event.target.reset();
  }

  return (
    <StyledFormComment onSubmit={handleSubmit}>
      <StyledCommentHeader htmlFor="comment">
        Leave a comment:{" "}
      </StyledCommentHeader>
      <label htmlFor="userName" style={{ fontWeight: "bold" }}>
        Your name:
      </label>
      <StyledInputName
        type="text"
        id="userName"
        name="userName"
        required
      ></StyledInputName>
      <label htmlFor="comment" style={{ fontWeight: "bold" }}>
        Your comment:
      </label>
      <StyledInput
        as="textarea"
        id="comment"
        name="comment"
        required
      ></StyledInput>
      <StyledButton type="submit">Submit</StyledButton>
    </StyledFormComment>
  );
}
