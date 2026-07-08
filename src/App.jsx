import Article from "./Article"
import Card from "./Card"

const App = () => {
    return (
        <main>
            <section className="cards">
                <Card 
                title="Group A"  
                
                image1="/images/br.png" 
                image2="/images/fr.png" 
                image3="/images/nl.png" 
                image4="/images/hr.png" 
                image5="/images/ma.png" 
                
                teamName1="Brazil"
                teamName2="France"
                teamName3="Netherlands" 
                teamName4="Coratia" 
                teamName5="Morocco"
                
                />

                <Card 
                title="Group C"
                
                image1="/images/ch.png" 
                image2="/images/uy.png" 
                image3="/images/ar.png" 
                image4="/images/py.png" 
                image5="/images/tr.png" 
                
                teamName1="Switzerland"
                teamName2="Uruguay"
                teamName3="Argentina" 
                teamName4="Paraguay" 
                teamName5="Turkey"
                
                />

                <Card 
                title="Group E"
                
                image1="/images/at.png" 
                image2="/images/pa.png" 
                image3="/images/gb-eng.png" 
                image4="/images/co.png" 
                image5="/images/za.png" 
                
                teamName1="Austria"
                teamName2="Panama"
                teamName3="England" 
                teamName4="Colombia" 
                teamName5="South Africa"

                />

                <Card 
                title="Group G"
                  
                image1="/images/ir.png" 
                image2="/images/mx.png" 
                image3="/images/ca.png" 
                image4="/images/gb-sct.png" 
                image5="/images/eg.png" 
                
                teamName1="Iran"
                teamName2="Mexico"
                teamName3="Canada" 
                teamName4="Scotland" 
                teamName5="Eqypt"
                
                />

                <Card 
                title="Group I"
                
                image1="/images/nz.png" 
                image2="/images/uz.png" 
                image3="/images/jo.png" 
                image4="/images/cd.png" 
                image5="/images/se.png" 
                
                teamName1="New Zealand"
                teamName2="Uzbekistan"
                teamName3="Jordon" 
                teamName4="DR Congo" 
                teamName5="Sweden"
                
                />
            </section>
            <div>
                <Article />
            </div>
            <section className="cards">
                <Card 
                title="Group B" 
                
                image1="/images/de.png" 
                image2="/images/es.png" 
                image3="/images/pt.png" 
                image4="/images/jp.png" 
                image5="/images/no.png" 
                
                teamName1="Germany"
                teamName2="Spain"
                teamName3="Portugal" 
                teamName4="Japan" 
                teamName5="Norway"
                
                />

                <Card 
                title="Group D" 
                
                image1="/images/tn.png" 
                image2="/images/dz.png" 
                image3="/images/sa.png" 
                image4="/images/cz.png" 
                image5="/images/kr.png" 
                
                teamName1="Tunisia"
                teamName2="Algeria"
                teamName3="Saudi Arabia" 
                teamName4="Czechia" 
                teamName5="South Korea"
                
                />

                <Card 
                title="Group F" 
                
                image1="/images/qa.png" 
                image2="/images/sn.png" 
                image3="/images/au.png" 
                image4="/images/al.png" 
                image5="/images/ec.png" 
                
                teamName1="Qatar"
                teamName2="Senegal"
                teamName3="Australia" 
                teamName4="Albania" 
                teamName5="Ecuador"
                
                />

                <Card 
                title="Group H" 
                
                image1="/images/cv.png" 
                image2="/images/iq.png" 
                image3="/images/fi.png" 
                image4="/images/id.png" 
                image5="/images/gr.png" 
                
                teamName1="Cape Verde"
                teamName2="Iraq"
                teamName3="Finland" 
                teamName4="Indonesia" 
                teamName5="Greece"
                
                />

                <Card 
                title="Group J" 
                
                image1="/images/be.png" 
                image2="/images/cw.png" 
                image3="/images/ht.png" 
                image4="/images/gh.png" 
                image5="/images/ci.png" 
                
                teamName1="Belgium"
                teamName2="Curaçao"
                teamName3="Haiti" 
                teamName4="Ghana" 
                teamName5="Ivory Coast"
                
                />
            </section>
        </main>
    )
}
export default App