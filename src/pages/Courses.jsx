import { Link } from 'react-router-dom';
import { BookOpen, Compass, Award, Globe, Code, PenTool, CheckCircle } from 'lucide-react';
import './Courses.css';

const Courses = () => {
  const programs = [
    {
      title: "Career Discovery Program",
      duration: "2 Weeks",
      for: "All Students",
      points: ["Self-discovery", "Career exploration", "Goal setting", "Understanding options", "Future planning"],
      icon: <Compass />
    },
    {
      title: "Soft skill Development",
      duration: "Self Paste",
      for: "All Students",
      points: ["Presentation Skills", "Communication", "Body Language", "Time Management", "Everyday Planning"],
      icon: <BookOpen />
    },
    {
      title: "Career Planning Program",
      duration: "4 Weeks",
      for: "Class 11, 12 & College Students",
      points: ["Career mapping", "Industry trends", "Decision-making", "Long-term planning", "Action plan creation"],
      icon: <TargetIcon />
    },
    {
      title: "Psychometric Assessment",
      duration: "Self-paced",
      for: "All Students",
      points: ["Personality Assessment", "Interest Assessment", "Aptitude Assessment", "Learning Style", "Recommendation Report"],
      icon: <Award />
    },
    {
      title: "Internship Guidance",
      duration: "2 Hours",
      for: "Class 12 & Graduates",
      points: ["College Selection", "Course Selection", "University Comparison", "Application Guidance", "Admission Strategy"],
      icon: <BookOpen />
    },
    {
      title: "Study Abroad Guidance",
      duration: "2 Hours",
      for: "Graduate and Post-Graduate",
      points: ["Country Selection", "University Selection", "SOP & LOR Guidance", "Scholarships"],
      icon: <Globe />
    },
    {
      title: "On Demand Webinars",
      duration: "Self-paced",
      for: "All Students",
      points: ["Communication Skills", "Leadership", "Data Analysis", "Memory Techniques", "Fellowships/Scholarships"],
      icon: <CheckCircle />
    },
    {
      title: "Digital Skills Program",
      duration: "4 Weeks",
      for: "All Students",
      points: ["MS Office", "AI Tools", "Digital Marketing", "Data Analysis Basics", "Cyber Safety"],
      icon: <Code />
    },
    {
      title: "Resume & Interview Prep",
      duration: "2 Weeks",
      for: "College Students & Grads",
      points: ["Resume Writing", "LinkedIn Profile", "HR Interview", "Technical Interview", "Mock Interviews"],
      icon: <PenTool />
    },
    {
      title: "Memory Techniques",
      duration: "2 Weeks",
      for: "All Students",
      points: ["Memory Blocks", "Active Recall", "Feynman Technique", "Memory Palace", "Mnemonics"],
      icon: <PenTool />
    },
    {
      title: "On Demand Workshops",
      duration: "2-3 Days",
      for: "Post Graduates , PhD, Post Doc",
      points: ["Scientific Talks", "Intrumentation Hands-On", "Data Analysis", "Scientific Networking", "Job Opportunities"],
      icon: <PenTool />
    },
    {
      title: "Mock Interviews",
      duration: "1 Hour Session",
      for: "Graduate, Post Graduate & Professionals",
      points: ["Interviews Ready Preprations", "Industry-Academic Experts Panel", "Individualized Feedback", "Gap Bridging Exercise"],
      icon: <PenTool />
    }
  ];

  return (
    <div className="courses-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container text-center animate-fade-in">
          <h1 className="heading-primary text-white">Transform Your Future with Expert Programs</h1>
          <p className="subheading text-white">Explore our carefully designed courses that help students build the right skills, choose the right career, and achieve academic and professional success.</p>
        </div>
      </section>

      {/* Course Catalog */}
      <section className="section-padding container">
        <div className="grid grid-cols-3 gap-8">
          {programs.map((program, idx) => (
            <div key={idx} className="course-card">
              <div className="course-icon">{program.icon}</div>
              <h3>{program.title}</h3>
              <div className="course-meta">
                <span><strong>Duration:</strong> {program.duration}</span>
                <span><strong>Best For:</strong> {program.for}</span>
              </div>
              <ul className="course-points">
                {program.points.map((point, i) => (
                  <li key={i}><CheckCircle size={14} className="icon-maize" /> {point}</li>
                ))}
              </ul>
              <button className="btn btn-outline full-width mt-4">Enroll Now</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// Dummy icon component for Target since it wasn't imported from lucide-react in this file but used above.
function TargetIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
  );
}

export default Courses;
