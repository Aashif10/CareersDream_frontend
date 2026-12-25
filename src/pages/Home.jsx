import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowLeft, CheckCircle, Star, ChevronLeft, ChevronRight, X } from 'lucide-react';
import img1 from '../assets/crousel/event1.jpeg';
import img2 from '../assets/crousel/event2.jpeg';
import img3 from '../assets/crousel/event3.jpeg';
import img4 from '../assets/crousel/event4.jpeg';
import img5 from '../assets/crousel/event5.jpeg';
import img6 from '../assets/crousel/event6.jpeg';
import img7 from '../assets/crousel/event7.jpeg';
import img8 from '../assets/crousel/event8.jpeg';
import img9 from '../assets/crousel/event9.jpeg';
import nationalEventImg from '../assets/Events/national_event.jpg';
import './Home.css';

const carouselImages = [
  { src: img1, alt: 'Career guidance session' },
  { src: img2, alt: 'Student mentoring' },
  { src: img3, alt: 'Career counselling workshop' },
  { src: img4, alt: 'Future planning and skills' },
  { src: img5, alt: 'Career counselling event' },
  { src: img6, alt: 'Student guidance workshop' },
  { src: img7, alt: 'Career development session' },
  { src: img8, alt: 'Interactive mentorship program' },
  { src: img9, alt: 'CareersDream event highlight' },
];

const carouselSlides = [...carouselImages, carouselImages[0]];

const recentEventsData = [
  {
    id: 1,
    image: nationalEventImg,
    title: 'Mohan Kumar',
    subtitle: 'National Career Seminar',
    description:
      'An interactive national seminar focused on helping students shift from confusion to curiosity, build resilience, and plan long-term career goals with clarity.',
  },
  {
    id: 2,
    image: img1,
    title: 'Aastha Jha',
    subtitle: 'School & College Outreach',
    description:
      'One-on-one counselling sessions and aptitude discussions designed to help students identify their core strengths and explore emerging career paths.',
  },
  {
    id: 3,
    image: img2,
    title: 'Riya Sharma',
    subtitle: 'Interactive Skill Session',
    description:
      'Hands-on mentorship workshop guiding graduates and school learners through resume building, communication skills, and interview readiness.',
  },
  {
    id: 4,
    image: img3,
    title: 'Priyanshu Verma',
    subtitle: 'Career Clarity Program',
    description:
      'Scientifically structured assessment camp enabling students and parents to make informed academic and subject selection decisions.',
  },
  {
    id: 5,
    image: img4,
    title: 'Future Skills & Higher Studies',
    subtitle: 'Expert Panel Discussion',
    description:
      'Industry experts and academic mentors shared actionable roadmaps for higher education, fellowships, and transitioning into modern careers.',
  },
];

const Home = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [selectedRecentEvent, setSelectedRecentEvent] = useState(null);
  const recentEventsRef = useRef(null);

  const location = useLocation();

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('token'));
  }, [location]);

  useEffect(() => {
    if (isCarouselPaused || selectedImageIndex !== null) return;
    const timer = setInterval(() => {
      setIsTransitionEnabled(true);
      setCurrentSlide((prev) => (prev >= carouselImages.length ? carouselImages.length : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [isCarouselPaused, selectedImageIndex]);

  const selectedImage = selectedImageIndex !== null ? carouselImages[selectedImageIndex] : null;

  const prevModalImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  const nextModalImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const scrollRecentEvents = (direction) => {
    if (!recentEventsRef.current) return;
    const container = recentEventsRef.current;
    const card = container.querySelector('.recent-event-card');
    const step = card ? card.offsetWidth + 24 : 320;
    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleTransitionEnd = () => {
    if (currentSlide === carouselImages.length) {
      setIsTransitionEnabled(false);
      setCurrentSlide(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitionEnabled(true);
        });
      });
    }
  };

  const prevSlide = () => {
    if (currentSlide === 0) {
      setIsTransitionEnabled(false);
      setCurrentSlide(carouselImages.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitionEnabled(true);
          setCurrentSlide(carouselImages.length - 1);
        });
      });
    } else {
      setIsTransitionEnabled(true);
      setCurrentSlide((prev) => prev - 1);
    }
  };

  const nextSlide = () => {
    if (currentSlide >= carouselImages.length) return;
    setIsTransitionEnabled(true);
    setCurrentSlide((prev) => prev + 1);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid animate-fade-in">
          <div className="hero-content">
            <h1 className="heading-primary">Shape Your Future with the Right Career Guidance</h1>
            <p className="subheading">At CareersDream, we help students discover their strengths, explore career opportunities, and make informed decisions through expert Counselling, psychometric assessments, and personalized career planning.</p>
            <div className="hero-buttons">
              <Link to={isLoggedIn ? "/counselling" : "/register"} className="btn btn-primary">Get Started</Link>
              {showLoginModal && <AdminLoginModal onClose={() => setShowLoginModal(false)} />}
              <Link to="/contact" className="btn btn-secondary">Book Free Counselling</Link>
            </div>
            <div className="trusted-by">
              <p>Trusted By: Helping students and parents make smarter career decisions.</p>
              <div className="stats-mini">
                <span><strong>100+</strong> Students Guided</span>
                <span><strong>10+</strong> Career Experts</span>
                <span><strong>95%</strong> Student Satisfaction</span>
              </div>
            </div>
          </div>

          <div
            className="hero-carousel"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
          >
            <div className="carousel-viewport">
              <div
                className={`carousel-track${isTransitionEnabled ? '' : ' no-transition'}`}
                style={{ transform: `translate3d(-${currentSlide * 100}%, 0, 0)` }}
                onTransitionEnd={handleTransitionEnd}
              >
                {carouselSlides.map((img, idx) => (
                  <div key={idx} className="carousel-slide">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="carousel-img"
                      loading="eager"
                      decoding="async"
                      onClick={() => setSelectedImageIndex(idx % carouselImages.length)}
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="carousel-arrow carousel-arrow-prev"
                onClick={prevSlide}
                aria-label="Previous slide"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="carousel-arrow carousel-arrow-next"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ChevronRight size={20} />
              </button>

              <div className="carousel-dots">
                {carouselImages.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`carousel-dot ${idx === currentSlide % carouselImages.length ? 'active' : ''}`}
                    onClick={() => {
                      setIsTransitionEnabled(true);
                      setCurrentSlide(idx);
                    }}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Carousel Image */}
      {selectedImage && (
        <div
          className="carousel-modal-overlay"
          onClick={() => setSelectedImageIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.alt}
        >
          <div className="carousel-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="carousel-modal-close"
              onClick={() => setSelectedImageIndex(null)}
              aria-label="Close image preview"
            >
              <X size={22} />
            </button>
            <button
              type="button"
              className="carousel-modal-arrow carousel-modal-arrow-prev"
              onClick={prevModalImage}
              aria-label="Previous image"
            >
              <ChevronLeft size={26} />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="carousel-modal-image"
            />
            <button
              type="button"
              className="carousel-modal-arrow carousel-modal-arrow-next"
              onClick={nextModalImage}
              aria-label="Next image"
            >
              <ChevronRight size={26} />
            </button>
          </div>
        </div>
      )}

      {/* About Section */}
      <section className="about-section section-padding">
        <div className="container text-center">
          <h2 className="heading-secondary">Your Trusted Career Counselling Partner</h2>
          <p className="about-text">
            Choosing the right career is one of the most important decisions in life. CareersDream empowers students with personalized career guidance, expert mentorship, aptitude assessments, and skill development programs.</p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us section-padding bg-light">
        <div className="container">
          <h2 className="heading-secondary text-center">Why Students Choose Us</h2>
          <div className="grid grid-cols-3 gap-8">
            <div className="card">
              <h3>Personalized Career Guidance</h3>
              <p>Receive one-on-one Counselling sessions based on your interests, strengths, personality, and aspirations.</p>
            </div>
            <div className="card">
              <h3>Career Assessment</h3>
              <p>Scientifically designed psychometric tests to discover your ideal career path.</p>
            </div>
            <div className="card">
              <h3>Experienced Counselors</h3>
              <p>Our certified career experts provide practical advice backed by industry knowledge.</p>
            </div>
            <div className="card">
              <h3>College & Course Selection</h3>
              <p>Get expert assistance in selecting the best colleges, universities, and courses.</p>
            </div>
            <div className="card">
              <h3>Skill Development</h3>
              <p>Enhance communication, leadership, critical thinking, and employability skills.</p>
            </div>
            <div className="card">
              <h3>Continuous Mentorship</h3>
              <p>Stay connected with mentors throughout your academic and professional journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services section-padding">
        <div className="container">
          <h2 className="heading-secondary text-center">Everything You Need to Build Your Career</h2>
          <div className="grid grid-cols-2 gap-8">
            <div className="service-item">
              <CheckCircle className="icon-maize" />
              <div>
                <h3>Career Counselling</h3>
                <p>Personalized guidance to help students identify the right career path.</p>
              </div>
            </div>
            <div className="service-item">
              <CheckCircle className="icon-maize" />
              <div>
                <h3>Psychometric Assessment</h3>
                <p>Understand your personality, aptitude, interests, and strengths.</p>
              </div>
            </div>
            <div className="service-item">
              <CheckCircle className="icon-maize" />
              <div>
                <h3>Career Planning</h3>
                <p>Create a clear roadmap for your academic and professional future.</p>
              </div>
            </div>


            <div className="service-item">
              <CheckCircle className="icon-maize" />
              <div>
                <h3>Resume & Interview Preparation</h3>
                <p>Build professional resumes and prepare for interviews with confidence.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="how-it-works section-padding bg-dark">
        <div className="container text-center">
          <h2 className="heading-secondary text-white">Your Career Journey in 5 Simple Steps</h2>
          <div className="steps-container">
            {[
              { step: 1, title: 'Register Your Account', desc: 'Create your CareersDream account in just a few minutes.' },
              { step: 2, title: 'Take Career Assessment', desc: 'Complete our scientifically designed aptitude and personality assessment.' },
              { step: 3, title: 'Meet Your Counselor', desc: 'Schedule a one-on-one Counselling session with our career expert.' },
              { step: 4, title: 'Receive Your Career Roadmap', desc: 'Get a personalized report with career recommendations and action plans.' },
              { step: 5, title: 'Achieve Your Dream Career', desc: 'Follow expert guidance, improve your skills, and achieve your goals.' }
            ].map(item => (
              <div key={item.step} className="step-card">
                <div className="step-number">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Events */}
      <section className="recent-events section-padding">
        <div className="container">
          <h2 className="heading-secondary text-center">Recent Events</h2>
          <div className="recent-events-wrapper">
            <button
              type="button"
              className="recent-events-arrow recent-events-arrow-prev"
              onClick={() => scrollRecentEvents('prev')}
              aria-label="Previous recent events"
            >
              <ArrowLeft size={18} />
            </button>

            <div className="recent-events-track" ref={recentEventsRef}>
              {recentEventsData.map((event) => (
                <div key={event.id} className="recent-event-card">
                  <div className="recent-event-img-wrap">
                    <img src={event.image} alt={event.title} className="recent-event-img" />
                  </div>
                  <div className="recent-event-body">
                    <h3 className="recent-event-title">{event.title}</h3>
                    <button
                      type="button"
                      className="recent-event-btn"
                      onClick={() => setSelectedRecentEvent(event)}
                    >
                      view more...
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="recent-events-arrow recent-events-arrow-next"
              onClick={() => scrollRecentEvents('next')}
              aria-label="Next recent events"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {selectedRecentEvent && (
        <div
          className="recent-event-modal-overlay"
          onClick={() => setSelectedRecentEvent(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedRecentEvent.title}
        >
          <div className="recent-event-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="recent-event-modal-close"
              onClick={() => setSelectedRecentEvent(null)}
              aria-label="Close event details"
            >
              <X size={20} />
            </button>
            <img
              src={selectedRecentEvent.image}
              alt={selectedRecentEvent.title}
              className="recent-event-modal-img"
            />
            <div className="recent-event-modal-body">
              <h3>{selectedRecentEvent.title}</h3>
              <p className="recent-event-subtitle">{selectedRecentEvent.subtitle}</p>
              <p>{selectedRecentEvent.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Testimonials */}
      <section className="testimonials section-padding">
        <div className="container">
          <h2 className="heading-secondary text-center">Testimonials</h2>
          <div className="grid grid-cols-3 gap-8">
            <div className="testimonial-card">
              <p>"It was an excellent experience in the workshop, as it pointed out many valid points everyone should work on. It was also an interactive session, that makes it more heartfelt.”</p>
              <h4>Saptarshi , Banaras Hindu University</h4>
              <div className="stars"><Star/><Star/><Star/><Star/><Star/></div>
            </div>
            <div className="testimonial-card">
              <p>"I found the session to be interactive and well suited to my needs.”</p>
              <h4>Anustup , University of Veterinary Medicine, Vienna (Austria)</h4>
              <div className="stars"><Star/><Star/><Star/><Star/><Star/></div>
            </div>
            <div className="testimonial-card">
              <p>"It was a really good experience, I really gained some deep information and knowledge.”</p>
              <h4>Anjali , Dhirendra Mahila PG College</h4>
              <div className="stars"><Star/><Star/><Star/><Star/><Star/></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta section-padding text-center">
        <div className="container">
          <h2 className="heading-secondary">Ready to Discover Your Dream Career?</h2>
          <p className="subheading">Take the first step toward a successful future with CareersDream. Connect with our expert counselors and receive personalized guidance tailored to your goals.</p>
          <div className="hero-buttons justify-center">
            <Link to="/contact" className="btn btn-primary">Book Free Counselling</Link>
            <Link to="/courses" className="btn btn-secondary">Explore Courses</Link>
            {/* Admin Button – opens login modal */}
            <Link to="/adminlogin" className="btn btn-admin">Admin</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
