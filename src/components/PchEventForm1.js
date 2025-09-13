import React, { Component } from 'react';

class PchEventForm1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      studentName: ""
    };
  }

  handleChange = (e) => {
    this.setState({
      studentName: e.target.value
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    alert("Student Name: " + this.state.studentName);
  };

  render() {
    return (
      <div className="alert alert-warning">
        <h2>Event Form 1</h2>
        <form onSubmit={this.handleSubmit}>
          <div className="mb-2">
            <label htmlFor="studentName">Student Name:</label>
            <input
              className="form-control"
              name="studentName"
              value={this.state.studentName}
              onChange={this.handleChange}
            />
          </div>
          <button className="btn btn-primary" type="submit">
            Submit
          </button>
        </form>
      </div>
    );
  }
}

export default PchEventForm1;
