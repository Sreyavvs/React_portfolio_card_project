//Component composition
import Avatar from "./Avatar";
import Bio from "./Bio";
import Header from "./Header";
import PersonalInfo from "./PersonalInfo";

import './PortfolioCard.css';


function PortfolioCard(){
    return(
        <div className="portfolio-card">
            <Header/>
            <div className="card-container">
                <Avatar/>
                <PersonalInfo/>
                <Bio/>
            </div>
        </div>
    );

}

export default PortfolioCard;