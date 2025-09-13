import React from 'react';

function PchEventComp() {
  const handleClick = () => {
    alert("Hello from Function Component!");
  };

  return (
    <div className="alert alert-primary">
      <h2>Event Component Function</h2>
      <button className="btn btn-success" onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}

export default PchEventComp;
