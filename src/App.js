/* eslint-disable react/jsx-pascal-case */
import React, { Component } from 'react'
import PCHEventForm1 from './components/PCHEventForm1'
import PCHEventForm2 from './components/PCHEventForm2'
import PCHEventForm3 from './components/PCHEventForm3'
import PCHEventForm4 from './components/PCHEventForm4'

class App extends Component {
  render() {
    return (
      <div className="container">
        <h1>Event Form Demo - Phạm Công Hiếu</h1>
        <PCHEventForm1 />
        <PCHEventForm2 />
        <PCHEventForm3 />
        <PCHEventForm4 name="Phạm Công Hiếu" />
      </div>
    )
  }
}

export default App
