import React, { Component } from 'react'

class PCH_EventForm3 extends Component {
  constructor(props) {
    super(props)
    this.state = {
      name: "Phạm Công Hiếu",
      job: "New Dev soft"
    }
  }

  handleChangeName = () => {
    this.setState({ name: "K22CNT3-ReactJs" })
  }
  handleChangeJob = () => {
    this.setState({ job: "Công nghệ phần mềm" })
  }

  render() {
    return (
      <div className='alert alert-primary'>
        <h2>Thay đổi dữ liệu trong state</h2>
        <p>Dữ liệu: {this.state.name} - {this.state.job}</p>
        <button onClick={this.handleChangeName}>Thay đổi Name</button>
        <button onClick={this.handleChangeJob}>Thay đổi Job</button>
      </div>
    )
  }
}

export default PCH_EventForm3
