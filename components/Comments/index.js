export default function Comments({ comments }) {
  return (
    <ul>
      {comments.map((comment, index) => (
        <li key={comment.slug + index}>
          {comment.text}, {comment.date}, {comment.time}
        </li>
      ))}
    </ul>
  );
}
