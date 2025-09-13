import React, { Component } from 'react';
import PchEventComp from './components/PchEventComp';
import PchEventCompClass from './components/PchEventCompClass';
import PchEventForm1 from './components/PchEventForm1';
import PchEventForm2 from './components/PchEventForm2';

class PchApp extends Component {
  render() {
    return (
      <div className="container border">
        <h1 className="text-center">ReactJs - Form - Event</h1>
        
        <PchEventComp />
        <PchEventCompClass />
        <PchEventForm1 />
        <PchEventForm2 />
      </div>
    );
  }
}

export default PchApp;
