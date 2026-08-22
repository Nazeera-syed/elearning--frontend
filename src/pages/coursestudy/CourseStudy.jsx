import React, { useEffect, useState } from 'react';
import './coursestudy.css';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CourseData } from '../../context/CourseContext';
import { server } from "../../main";
import axios from 'axios';



const CourseStudy = ({ user }) => {

  const [lectures, setLectures] = useState([]);
  const [pdfs, setPdfs] = useState([]);


  const params = useParams();

  const { fetchCourse, course } = CourseData();


  const navigate = useNavigate();

  if (user && user.role !== "admin" && !user.subscription.includes(params.id))
    return navigate("/");

  useEffect(() => {

    fetchCourse(params.id);
    fetchLectures();
    fetchPdfs();

  }, []);

  async function fetchPdfs() {
    try {
      const { data } = await axios.get(`${server}/api/pdfs/${params.id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      setPdfs(data.pdfs);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }



  const fetchLectures = async () => {
    try {
      const { data } = await axios.get(`${server}/api/lectures/${params.id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      setLectures(data.lectures);
    } catch (error) {
      console.error(error);
    }
  };

  console.log(course.description)
  return (
    <>
      {course && (
        <div className="course-study-page">
          <div className="detail-content">

            <h1>{course.title}</h1>
            <h5>Duration - {course.duration} weeks</h5>

          </div>
          <div className="description-page">
            <img src={`${server}/${course.image}`} alt="" width={350} />
            <h2>About This Course</h2>
            <div className="descp" dangerouslySetInnerHTML={{ __html: course.description }} />

            <div className="courses-card">
              <h2 className="coursehead">Course Content</h2>
              <div className="linkpage">
                <Link to={`/lectures/${course._id}`}>
                  <h2>Videos</h2>
                </Link>


                <Link to={`/pdf/${course._id}`}>
                  <h2>PDF</h2>
                </Link>
              </div>
              {/* ✅ Show lecture titles directly below */}

              <div className="course-list">Video Content
                {lectures.map((lec) => (
               <li className="icon"
                    key={lec._id}>{lec.title}</li>
                ))}
              </div>

              {/* ✅ Show lecture titles directly below */}
              <div className="course-list">Pdf Content
                {pdfs.map((pdf) => (
                  <li key={pdf._id}>{pdf.title}</li>
                ))}
              </div>
            </div>




          </div>


        </div>


      )}
    </>
  );
}

export default CourseStudy;
