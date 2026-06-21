// Personal info component
function PersonalInfo(){
    const name = 'Sreya' ;
    const role = 'Backend Developer' ;
    const location = 'Hyderabad' ;
    const email = 'satyasreyavv@gmail.com' ;
    return(
        <div className = "personainfo">
            <h2 className = "name"> {name} </h2>
            <p className = "role"> {role} </p>
            <p className = "location"> {location} </p>
            <p className = "email"> {email} </p>
        </div>
    );
}

export default PersonalInfo;