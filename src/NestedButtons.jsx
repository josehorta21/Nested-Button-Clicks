function NestedButtons() {
    const handleOuterClick = () => {
      alert("Outer container clicked");
      console.log("Outer container clicked");
    };
  
    const handleInnerClick = (e) => {
      e.stopPropagation();
      alert("Inner button clicked");
      console.log("Inner button clicked");
    };
  
    return (
      <section className="demo-container">
        <div className="info-card">
          <h1>Event Propagation Demo</h1>
          <p>
            This React component demonstrates how event bubbling works and how
            <strong> event.stopPropagation()</strong> prevents a click on the
            inner button from triggering the parent container.
          </p>
        </div>
  
        <div className="outer-box" onClick={handleOuterClick}>
          <span className="outer-label">Outer Container</span>
  
          <button className="inner-button" onClick={handleInnerClick}>
            Inner Button
          </button>
        </div>
  
        <div className="instructions-card">
          <h2>How to test</h2>
          <ul>
            <li>Click the outer container → only the outer message should appear.</li>
            <li>Click the inner button → only the inner message should appear.</li>
            <li>The inner button should not trigger the outer container click.</li>
          </ul>
        </div>
      </section>
    );
  }
  
  export default NestedButtons;