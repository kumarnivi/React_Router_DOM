import { Link, useParams } from "react-router-dom";

function UserDetails() {
    const userList = [
        {
            id:1,
            name: "john",
            Address:"Jaffna",
            About: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
        },
        {
            id:2,
            name: "kamal",
            Address:"Kilinochchi",
            About: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."

        }
    ]
const {id} = useParams();
const user = userList.find((u) => u.id === Number(id));

if(!user) {
    return <h2> User is Not Found </h2>
}

    return ( <>

    <div> 
        <h2>User Name : {user.name} </h2>
        <p> User About : {user.About}  </p>
        <Link to="/About" > back to About !</Link>
    </div>
    
    </> );
}

export default UserDetails;