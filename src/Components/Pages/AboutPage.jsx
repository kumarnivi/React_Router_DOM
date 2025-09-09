import { useParams, Link } from "react-router-dom";

function About() {
    

    const userList = [
        {
            id:1,
            name: "John",
            Address:"Jaffna"
        },
        {
            id:2,
            name: "kamal",
            Address:"Kilinochchi"
        }
    ]

    return (<>
     <h1> Hello I am About Page !</h1>
   
    {/* User List */}
     <h1>User List</h1>
     {userList?.map((userData) => (
        <div key={userData.id}>
 <hr />
            <h3>User Name : {userData.name} </h3>
           
            <p>Adress : {userData.Address} </p>
            <Link to={`/user/${userData.id}`}>Click here !</Link>
            <hr />
        </div>
     ) )}

    </>  );
}

export default About;


 