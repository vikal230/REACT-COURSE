const CurrentTime = () => {
  let time = new Date();
  console.log(Date);

  return <p className="lead">this is the current time: {time.toLocaleDateString()} - {time.toLocaleTimeString()}</p>;
};
export default CurrentTime;
