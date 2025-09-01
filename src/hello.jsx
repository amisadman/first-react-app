function Hello() {
  let name = "Sadman";
  var count = 0;
  let currentMessage = () => {
    count++;
    return count;
  };
  return (
    <div>
      <h3>
        Message: {currentMessage()} Hello {name}
      </h3>
      <h3>
        Message: {currentMessage()} Hello {name}
      </h3>
      <h3>
        Message: {currentMessage()} Hello {name}
      </h3>
    </div>
  );
}
export default Hello;
