import { useState, useEffect } from "react";
import "../styles/HowWeBuild.css";

const stages = [
  {
    number: "01",
    title: "Listen",
    description:
      "We start in the field, with citizens, shoppers and shop owners, to find the everyday friction worth removing.",
    output: "A real problem, in people's own words",
  },
  {
    number: "02",
    title: "Imagine",
    description:
      "Ideas are explored and shaped into practical concepts that solve real problems.",
    output: "A validated concept",
  },
  {
    number: "03",
    title: "Build",
    description:
      "The solution is engineered into a usable product with modern technology.",
    output: "A working product",
  },
  {
    number: "04",
    title: "Prove",
    description:
      "Real people test the product and provide feedback before launch.",
    output: "Validated by users",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "The product is released and made available to its intended audience.",
    output: "Live deployment",
  },
  {
    number: "06",
    title: "Evolve",
    description:
      "We continuously improve based on feedback and analytics.",
    output: "Continuous improvement",
  },
];

const HowWeBuild=()=>{
    const [activeStage, setActiveStage] = useState(0);

    useEffect(()=>{
        const timer= setInterval(()=>{
            setActiveStage((prev)=>
                prev === stages.length - 1 ? 0 : prev +1
                );
        },5000);
        return ()=>clearInterval(timer);
    },[]);

    return(<>
        <section id="how-we-build">
            <p className="section-label">HOW WE BUILD · SIX STAGES</p>
            <div className="section-top">
                <div className="left-content">
                    <h2 id="how">From a real problem to a product people use<span>.</span></h2>
                </div>
                <div className="right-content">
                    <p>Every S3 product follows the same path. The dial turns one notch at a time, and nothing moves forward until the people it's built for say it works.</p>
                </div>
            </div>
            <div className="stage-buttons">

      {stages.map((stage, index) => (
        <button
          key={index}
          className={
            activeStage === index
              ? "active-btn"
              : ""
          }
          onClick={() =>
            setActiveStage(index)
          }
        >
          {stage.number} {stage.title}
        </button>
      ))}

    </div>
        
    <div className="process-card">

      <span>
        Stage <span>{stages[activeStage].number}</span>/06
      </span>

      <h3>
        {stages[activeStage].title}
      </h3>

      <p id="description">
        {stages[activeStage].description}
      </p>

      <hr />

      <p className="output">
        Output: {stages[activeStage].output}
      </p>

    </div>
        </section>
    </>);
}

export default HowWeBuild;