import { Link } from 'react-router-dom';
import { Target, Lightbulb, Heart, Shield, Users, BookOpen, Star } from 'lucide-react';
import oliviaImg from '../assets/olivia.jpeg';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container text-center animate-fade-in">
          <h1 className="heading-primary text-white">About CareersDream</h1>
          <p className="subheading text-white">Empowering students to make confident career decisions through expert guidance, personalized counseling, and future-focused learning.</p>
        </div>
      </section>

      {/* Who We Are & Our Story */}
      <section className="section-padding container">
        <div className="story-header text-center">
          <h2 className="heading-secondary">About Us – The Story Behind CareersDream</h2>
          <p className="story-subtitle">Born from Experience. Driven by Purpose. Built to Empower.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 items-center story-grid">
          <div className="story-image-wrapper">
            <img src={oliviaImg} alt="The Story Behind CareersDream" className="story-image" />
          </div>
          <div className="story-box bg-light">
            <p>Every meaningful initiative begins with a story. CareersDream began with mine.</p>
            <blockquote className="story-quote">
              "CareersDream was created not because my career journey was perfect, but because it wasn't. Every challenge I encountered made me realise how much difference the right guidance, support and opportunities can make."
            </blockquote>
            <p>At CareersDream, we believe that career development goes far beyond choosing a profession. It is about discovering potential, making informed decisions, building relevant skills and preparing for the opportunities and challenges of the real world.</p>
            <p>Through career counselling, mentorship, skill-development initiatives, interactive workshops and professional guidance, we aim to create a supportive ecosystem where individuals can explore possibilities, gain clarity and take confident steps towards their aspirations.</p>
            <p>We want to make career guidance more accessible, practical and meaningful — from school students exploring their interests to graduates, researchers and professionals navigating their next big transition.</p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision section-padding bg-dark text-center">
        <div className="container grid grid-cols-2 gap-8">
          <div className="card-dark">
            <Target size={48} className="icon-maize mb-4 mx-auto" />
            <h3 className="text-champagne">Our Mission</h3>
            <p>To empower every student with the knowledge, confidence, and guidance needed to choose the right career and achieve lifelong success.</p>
          </div>
          <div className="card-dark">
            <Lightbulb size={48} className="icon-maize mb-4 mx-auto" />
            <h3 className="text-champagne">Our Vision</h3>
            <p>To become India's most trusted career counseling platform, helping millions of students build meaningful and successful careers.</p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="core-values section-padding container">
        <h2 className="heading-secondary text-center">Our Core Values</h2>
        <div className="grid grid-cols-3 gap-8 mt-8">
          {[
            { icon: <Heart />, title: 'Student First', desc: 'Every decision we make is focused on helping students succeed.' },
            { icon: <Shield />, title: 'Integrity', desc: 'We provide honest, transparent, and unbiased career guidance.' },
            { icon: <Star />, title: 'Excellence', desc: 'We strive to deliver high-quality counseling and educational services.' },
            { icon: <Lightbulb />, title: 'Innovation', desc: 'We continuously adopt new tools and technologies to improve career guidance.' },
            { icon: <Users />, title: 'Collaboration', desc: 'We work closely with students, parents, schools, and industry experts.' },
            { icon: <BookOpen />, title: 'Lifelong Learning', desc: 'We encourage continuous growth, adaptability, and skill development.' }
          ].map((val, idx) => (
            <div key={idx} className="value-card text-center">
              <div className="icon-wrapper mx-auto mb-4">{val.icon}</div>
              <h3>{val.title}</h3>
              <p>{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta section-padding text-center">
        <div className="container">
          <h2 className="heading-secondary">Ready to Build Your Future?</h2>
          <p className="subheading">Take the first step toward a successful career with expert guidance from CareersDream.</p>
          <div className="hero-buttons justify-center">
            <Link to="/contact" className="btn btn-primary">Book Free Counseling</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
