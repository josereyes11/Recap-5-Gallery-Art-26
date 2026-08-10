import styled from "styled-components";

const StyledList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 600px;
  padding-inline-start: 0;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const StyledComment = styled.li`
  display: flex;
  flex-direction: column;
`;

export default function Comments({ comments }) {
  return (
    <StyledList>
      {comments.map((comment, index) => (
        <StyledComment key={comment.slug + index}>
          <span>
            {comment.user} {comment.date} {comment.time}
          </span>
          <p>{comment.text} </p>
        </StyledComment>
      ))}
    </StyledList>
  );
}
