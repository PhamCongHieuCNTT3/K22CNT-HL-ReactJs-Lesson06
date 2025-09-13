import React, { Component } from 'react';

class PchEventCompClass extends Component {
  pch_Func1 = () => {
    alert("Hàm không có tham số");
  };

  pch_Func2 = (param) => {
    alert("Hàm có tham số:\n" + param);
  };

  render() {
    return (
      <div className="alert alert-primary">
        <h2>Event - Class Component</h2>
        <button className="btn btn-success m-1" onClick={this.pch_Func1}>
          Click
        </button>
        <button
          className="btn btn-danger m-1"
          onClick={() => this.pch_Func2("Chung Trịnh Văn")}
        >
          Click Param
        </button>
      </div>
    );
  }
}

export default PchEventCompClass;
