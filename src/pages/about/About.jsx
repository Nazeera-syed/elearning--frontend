import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBullseye,
  FaLaptopCode,
  FaChartLine,
  FaCogs,
  FaGraduationCap,
  FaTasks,
  FaUserFriends,
  FaClock,
  FaSyncAlt,
} from "react-icons/fa";
import "./about.css";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="about">
      {/* Hero / Intro */}
      <div className="about-hero">
        <h1>About Us</h1>
        <p>
          We're a modern online learning platform committed to helping you
          build real, job-ready skills. From full-stack development to
          Python, Docker, and digital marketing, every course is designed to
          be practical, beginner-friendly, and taught by experienced
          instructors — so you learn by doing, not just watching.
        </p>
      </div>

      {/* Mission */}
      <div className="about-mission">
        <div className="mission-icon">
          <FaBullseye />
        </div>
        <div className="mission-text">
          <h2>Our Mission</h2>
          <p>
            To make quality, practical tech education accessible to everyone
            — regardless of background or experience level.
          </p>
        </div>
      </div>

      {/* What We Offer */}
      <div className="about-section">
        <h2>What We Offer</h2>
        <div className="offer-grid">
          <div className="offer-card">
            <FaLaptopCode className="offer-icon" />
            <h3>Web Development</h3>
            <p>Full-stack courses covering MERN, React, and modern frontend tools.</p>
          </div>
          <div className="offer-card">
            <FaGraduationCap className="offer-icon" />
            <h3>Programming Languages</h3>
            <p>Learn Python, Java, and more with hands-on, project-based lessons.</p>
          </div>
          <div className="offer-card">
            <FaCogs className="offer-icon" />
            <h3>DevOps &amp; Tools</h3>
            <p>Get comfortable with Docker and other tools used in real development teams.</p>
          </div>
          <div className="offer-card">
            <FaChartLine className="offer-icon" />
            <h3>Digital Marketing</h3>
            <p>Master SEO, social media, and content strategy to grow any brand online.</p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="about-section why-us">
        <h2>Why Choose Us</h2>
        <div className="why-grid">
          <div className="why-item">
            <FaTasks className="why-icon" />
            <p>Project-based learning, not just video lectures</p>
          </div>
          <div className="why-item">
            <FaUserFriends className="why-icon" />
            <p>Beginner-friendly explanations, no prior experience needed</p>
          </div>
          <div className="why-item">
            <FaClock className="why-icon" />
            <p>Self-paced courses you can learn on your own schedule</p>
          </div>
          <div className="why-item">
            <FaSyncAlt className="why-icon" />
            <p>Regularly updated content to match industry trends</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="about-cta">
        <h2>Ready to Start Learning?</h2>
        <p>Explore our courses and take the first step toward your next skill.</p>
        <button onClick={() => navigate("/courses")}>Explore Courses</button>
      </div>
    </div>
  );
};

export default About;
