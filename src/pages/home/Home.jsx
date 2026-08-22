import React from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";

import { CourseData } from "../../context/CourseContext";
import CourseCard from "../../components/coursecard/CourseCard";
import heroIllustration from "../../assets/hero-illustration.svg";
import { FaBookOpen, FaUserGraduate, FaChalkboardTeacher, FaStar } from "react-icons/fa";

const stats = [
  { icon: <FaBookOpen />, value: "500+", label: "Courses" },
  { icon: <FaUserGraduate />, value: "10K+", label: "Students" },
  { icon: <FaChalkboardTeacher />, value: "50+", label: "Instructors" },
  { icon: <FaStar />, value: "4.8", label: "Average Rating" },
];

const Home = () => {
  const navigate = useNavigate();
  const { courses } = CourseData();

  // Reuse existing course data fetched from the backend (CourseContext) —
  // no new API calls, no fake data. Show only the first 4 available courses.
  const featuredCourses = courses ? courses.slice(0, 4) : [];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-text">
            <h1>
              Learn New Skills.
              <br />
              <span className="highlight">Advance Your Career.</span>
            </h1>
            <p>
              Discover high-quality courses taught by expert instructors.
              Learn at your own pace and build skills for your future.
            </p>
            <button onClick={() => navigate("/courses")} className="common-btn hero-btn">
              Explore Courses
            </button>

            {/* HERO STATISTICS */}
            <div className="hero-stats">
              {stats.map((stat, index) => (
                <div className="stat-item" key={index}>
                  <span className="stat-icon">{stat.icon}</span>
                  <div>
                    <h3>{stat.value}</h3>
                    <p>{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-image">
            {/*
              Placeholder illustration (src/assets/hero-illustration.svg).
              To use your own image, replace that file — or swap this import
              for a different asset — no other code changes needed.
            */}
            <img
              src={heroIllustration}
              alt="Student learning online with a laptop and headphones"
              width="560"
              height="480"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* FEATURED COURSES SECTION */}
      <section className="featured-courses">
        <h2>Featured Courses</h2>

        <div className="course-container">
          {featuredCourses.length > 0 ? (
            featuredCourses.map((course) => <CourseCard key={course._id} course={course} />)
          ) : (
            <p>No Courses Yet</p>
          )}
        </div>

        <button onClick={() => navigate("/courses")} className="common-btn view-all-btn">
          View All Courses
        </button>
      </section>
    </div>
  );
};

export default Home;
