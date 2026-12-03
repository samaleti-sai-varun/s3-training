import "../styles/TrainingProgram.css";

const TrainingProgram=()=>{
    return(<>
    <section id="training-program">
        <div className="section-label">TRAINING PROGRAMME · SIX MONTHS</div>
        <div className="section-top">
            <div className="left-content">
                <h2>Train<span>.</span> Build<span>.</span> Evolve<span>.</span></h2>
            </div>
            <div className="right-content">
                <p>
                Three months of free training, then a three-month paid internship on real projects. Anyone can apply, and the terms are shown up front.
                </p>
            </div>
        </div>
        <div className="training-process">
            <div className="training">
                <p className="phase">PHASE 01/ 3 MONTHS</p>
                <h5>Training</h5>
                <p id="free">Free</p>
                <p>Structured learning, engineering habits and guided practice, with attendance expectations and regular evaluation. There is no fee.</p>
            </div>
            <div className="selection">
                <p>SELECTION</p>
            </div>
            <div className="internship">
                <p className="phase">PHASE 02/ 3 MONTHS</p>
                <h5>Internship</h5>
                <p id="stipend">Selection-based · ₹15,000 per month</p>
                <p>Trainees selected on their training performance join a three-month internship on real projects, with a stipend of ₹15,000 per month. Interns selected at the end of the internship are offered employment with S3 Datacom Solutions.</p>
            </div>
        </div>
    </section>
    </>)
}
export default TrainingProgram;