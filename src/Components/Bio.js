// Bio component
function Bio(){
    const biotext = "Have 3+ years of Experience in backend Django Development. Upskilling myself to become a full-stack developer."
    const skills = ["Git", "Python", "Django", "React", "CSS", "JavaScript"]
    return(
        <div className = "bio-section">
            <h3>About me</h3>
            <p className="bio-text"> {biotext} </p>
            <h3> Skills </h3>
            <div className="skills-container">
                {skills.map((skill, index) => (<span key = {index} className="skill-tag">{skill}</span>))}
            </div>
        </div>
    );
}

export default Bio;