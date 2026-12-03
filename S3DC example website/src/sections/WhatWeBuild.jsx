import "../styles/WhatWeBuild.css";

const WhatWeBuild=()=>{
    return(<>
    <section id="what-we-build">
        <p className="section-label">WHAT WE BUILD · SIX COMMITMENTS</p>
        <div className="section-top">
            <div className="left-content">
            <h2 id="what">
                Technology that
                brings people and business closer<span>.</span>
            </h2>
        </div>
        <div className="right-content">
            <p>
                S3 Datacom Solutions builds its own
                AI-driven applications that simplify
                everyday life for citizens and give
                independent businesses the digital
                strength once reserved for large
                enterprises. Each product narrows
                the gap between communities,
                consumers and the establishments
                that serve them.
            </p>
        </div>
        </div>
        <div className="cards">
            <div className="card">
                <span>01/06</span>
                <h3>Everyday life, simplified</h3>
                <p>AI-native applications that take
                    the friction out of what people
                    do every day.
                </p>
            </div>
            <div className="card">
                <span>02/06</span>
                <h3>Vendors, empowered</h3>
                <p>A digital front door for independent businesses, with intelligent tools that give a neighbourhood shop the reach, insight and automation large enterprises take for granted.
                </p>
            </div>
            <div className="card">
                <span>03/06</span>
                <h3>Communities, connected</h3>
                <p>Platforms that close the gap between citizens, consumers and the local businesses around them, built on verified identities and earned trust.
                </p>
            </div>
            <div className="card">
                <span>04/06</span>
                <h3>Commerce, reimagined</h3>
                <p>Marketplaces for high-trust sectors, where the right match between a buyer and a seller, or a person and an opportunity, changes everything.
                </p>
            </div>
            <div className="card">
                <span>05/06</span>
                <h3>AI in every layer</h3>
                <p>Every product is designed AI-first: understanding what people mean, recommending what fits, automating the routine and flagging what looks wrong.
                </p>
            </div>
            <div className="card">
                <span>06/06</span>
                <h3>Built for India's scale</h3>
                <p>Engineered in Hyderabad for a country of many cities, languages and devices, with security and scale designed in from the first line of code.
                </p>
            </div>
        </div>
    </section>
    </>);
}
export default WhatWeBuild;