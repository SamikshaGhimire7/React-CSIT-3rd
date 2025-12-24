function Student({name="guest" , age="50", isStudent=false})
{
  return(
    <> 
    <p>Name:{name} </p>
    <p>Age:{age} </p>
    <p>Student:{isStudent} </p>
    </>
  )
};
export default Student