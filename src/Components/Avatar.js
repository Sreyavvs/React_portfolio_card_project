// Avatar component

function Avatar(){
    return(
        <div className = "avatar-container">
            <img src = "./passportphoto.jpg" alt = "Profile" className = "avatar-image" />
            <div className = "avatar-border"></div>
        </div>
    );
}

export default Avatar;