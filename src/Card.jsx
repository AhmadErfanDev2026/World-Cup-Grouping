const Card = ({title, image1, image2, image3, image4, image5, teamName1, teamName2, teamName3, teamName4, teamName5}) => {
    return (
        <div className="card-section">
            <section id="group">
                <h3>{title}</h3>
            </section>
            <section className="Teams">
                <div>
                    <img src={image1}/>
                    <p>{teamName1}</p>
                </div>
                <div>
                    <img src={image2}/>
                    <p>{teamName2}</p>
                </div>
                <div>
                    <img src={image3}/>
                    <p>{teamName3}</p>
                </div>
                <div>
                    <img src={image4}/>
                    <p>{teamName4}</p>
                </div>
                <div>
                    <img src={image5}/>
                    <p>{teamName5}</p>
                </div>
            </section>
        </div>
    )
}
export default Card