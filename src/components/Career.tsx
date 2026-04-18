import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Video Editor</h4>
                <h5>Self-Employed</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              I started my journey as a freelance video editor, working with
              different clients and creating content for social media, YouTube,
              and promotional projects. This helped me build strong editing
              skills and real-world experience.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Video Editor</h4>
                <h5>Buzzyourmarket</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              I joined Buzzyourmarket as a video editor, where I worked on
              professional projects, improving content quality and collaborating
              with a creative team to deliver engaging videos for clients.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Video Editor (Current)</h4>
                <h5>Buzzyourmarket</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently, I am working as a video editor at Buzzyourmarket,
              continuously improving my skills and creating high-quality,
              creative video content for brands and digital platforms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
