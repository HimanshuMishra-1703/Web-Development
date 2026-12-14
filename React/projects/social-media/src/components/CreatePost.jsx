const CreatePost = () => {
  return (
    <htmlhtmlForm>
      <div className="mb-3">
        <label htmlhtmlFor="exampleInputEmail1" className="htmlhtmlForm-label">
          Email address
        </label>
        <input
          type="email"
          className="htmlhtmlForm-control"
          id="exampleInputEmail1"
          aria-describedby="emailHelp"
        />
        <div id="emailHelp" className="htmlhtmlForm-text">
          We'll never share your email with anyone else.
        </div>
      </div>
      <div className="mb-3">
        <label htmlhtmlFor="exampleInputPassword1" className="htmlhtmlForm-label">
          Password
        </label>
        <input
          type="password"
          className="htmlhtmlForm-control"
          id="exampleInputPassword1"
        />
      </div>
      <div className="mb-3 htmlhtmlForm-check">
        <input type="checkbox" className="htmlhtmlForm-check-input" id="exampleCheck1" />
        <label className="htmlhtmlForm-check-label" htmlhtmlFor="exampleCheck1">
          Check me out
        </label>
      </div>
      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </htmlhtmlForm>
  );
};

export default CreatePost;
