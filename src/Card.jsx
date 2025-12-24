
import pandu from "./assets/pandu.png"
function Card()
{
return(
<div className="card">
  <img src={pandu} alt="Card-img" className="Card-image"></img>
  <h2>Samiksha Ghimire</h2>
  <p>IT student</p>
</div>
);
}
export default Card