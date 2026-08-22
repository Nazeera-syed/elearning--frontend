import React, { useState } from 'react';
import Layout from '../Utils/Layout';
import { Link, useNavigate } from 'react-router-dom';
import './admincourses.css';
import { CourseData } from '../../context/CourseContext'
import toast from "react-hot-toast";
import axios from "axios";
import { server } from "../../main";
import RichTextEditor from '../../components/RichTextEditor';


const categories = [
  "MERN STACK FULL COURSE",
  "REACT FULL COURSE",
  "PYTHON",
  "DOCKER",
  "AWS",
  "JAVA",
  "DIGITAL MARKETING"

];

const AdminCourses = ({user}) => {
    const navigate = useNavigate();

    if(user && user.role!=="admin")
        return navigate('/');
  
const[input,setInput]=useState({
  description:"",
})

  const [title, setTitle] = useState("");

  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  const [duration, setDuration] = useState("");
  const [image, setImage] = useState("");
  const [imagePrev, setImagePrev] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);


  const changeImageHandler = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onloadend = () => {
      setImagePrev(reader.result);
      setImage(file);
    };
  };


     const { courses, fetchCourses } = CourseData();

     const submitHandler = async (e) => {
    e.preventDefault();
    setBtnLoading(true);

    const myForm = new FormData();

    myForm.append("title", title);
    myForm.append("description",input.description);
    myForm.append("category", category);
    myForm.append("price", price);

    myForm.append("duration", duration);
    myForm.append("file", image);

    try {
      const { data } = await axios.post(`${server}/api/course/new`, myForm, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      toast.success(data.message);
      setBtnLoading(false);
      await fetchCourses();
      setImage("");
      setTitle("");
      setInput("");

      setDuration("");
      setImagePrev("");
  
      setPrice("");
      setCategory("");
    } catch (error) {
      toast.error(error.response.data.message);
    }

  };

  return (
    <Layout>
       <div className="flex-1">
        <div className="flex items-center justify-space mb-10">
          <h1 className='font-bold text-xl'>Add Courses</h1>
          
          <button  onClick={()=>navigate('/courses')}>Go to Course Page</button>
        
          </div>
          <div className="left">
            <div className="course-form">
          
              <form onSubmit={submitHandler}>
                <label htmlFor="text">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />

                <label htmlFor="text">Description</label>
               <RichTextEditor input={input} setInput={setInput}/>

                <label htmlFor="text">Price</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />

               

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value={""}>Select Category</option>
                  {categories.map((e) => (
                    <option value={e} key={e}>
                      {e}
                    </option>
                  ))}
                </select>

                <label htmlFor="text">Duration</label>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  required
                />

                <input type="file" required onChange={changeImageHandler} />
                {imagePrev && <img src={imagePrev} alt="" width={300} />}
                 <div>
                <button
                  type="submit"
                  disabled={btnLoading}
                  className="common-btn"
                >
                  {btnLoading ? "Please Wait..." : "Add"}
                  <Link to="/courses"></Link>
                </button>
                </div>
              </form>
              </div>
            </div>
          </div>
        
    

   
        
 </Layout>
         
  );
}

export default AdminCourses;
