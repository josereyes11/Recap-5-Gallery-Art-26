export default function CommentForm({ onSubmitComment }) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    onSubmitComment(data.comment);
    event.target.reset();
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="comment">Leave a comment: </label>
      <input type="text" id="comment" name="comment" required></input>
      <button type="submit">Submit</button>
    </form>
  );
}
