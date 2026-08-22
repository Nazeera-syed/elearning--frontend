import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './pdf.css'
import { useNavigate, useParams } from 'react-router-dom';
import { server } from '../../main';
import Loading from '../../components/loading/Loading';
import toast from 'react-hot-toast';

const Pdf = ({user}) => {

  const [pdfs, setPdfs] = useState([]);
    const [pdf, setPdf] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pdfLoading, setPdfLoading] = useState(false);
    const [show, setShow] = useState(false);
      const [imagePrev, setImagePrev] = useState("");


     const [title, setTitle] = useState("");
      const [description, setDescription] = useState("");
      const [image, setImage] = useState("");
    
      const [btnLoading, setBtnLoading] = useState(false);


    const navigate = useNavigate();

   const params = useParams();

    if (user && user.role !== "admin" && !user.subscription.includes(params.id))
    return navigate("/");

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

  async function fetchPdf(id) {
    setPdfLoading(true);
    try {
      const { data } = await axios.get(`${server}/api/pdf/${id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      setPdf(data.pdf);
      setPdfLoading(false);
    } catch (error) {
      console.log(error);
      setPdfLoading(false);
    }
  }

const changePdfHandler = e=>{
   const file = e.target.files[0];
  console.log(file);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setImagePrev(reader.result);
      setImage(file);
      
    }
}

  const submitHandler = async(e) =>{
     setBtnLoading(true);
    e.preventDefault();
    const myForm = new FormData();

    myForm.append("title", title);
    myForm.append("description", description);
    myForm.append("file", image);

    try {
      const { data } = await axios.post(
        `${server}/api/course/pdf/${params.id}`,
        myForm,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      toast.success(data.message);
      setBtnLoading(false);
      setShow(false);
      fetchPdfs();
      setTitle("");
      setDescription("");
      setImage("");
      setImagePrev("");
    } catch (error) {
      toast.error(error.response.data.message);
      setBtnLoading(false);
    }
  };


  const deletePdf = async (id) => {
    if (confirm("Are you sure you want to delete this pdf")) {
      try {
        const { data } = await axios.delete(`${server}/api/pdf/${id}`, {
          headers: {
            token: localStorage.getItem("token"),
          },
        });

        toast.success(data.message);
        fetchPdfs();
      } catch (error) {
        toast.error(error.response.data.message);
      }
    }
  };



   useEffect(()=>{
      fetchPdfs();
    },[])




  return (
    <>
      {loading ? (
        <Loading/>
      ) : (
        <>
         
          <div className="lecture-page">
            <div className="left">
              {pdfLoading ? (
                <Loading />
              ) : (
                <>
                  {pdf.pdfImg ? (
                    <>
                      <iframe

                        src={`${server}/${pdf.pdfImg}`}
                        width={"100%"}
                        height={"500px"}
                        
                    
                    />
                      <h1>{pdf.title}</h1>
                      <h3>{pdf.description}</h3>
                    </>
                  ) : (
                    <h1>Please Select a Pdf</h1>
                  )}
                </>
              )}
        </div>

         <div className="right">
              <button className="common-btn" onClick={()=>navigate("/courses")}>Back to Course</button>
              {user && user.role === "admin" && (
                <button className="common-btn" onClick={() => setShow(!show)}>
                  {show ? "Close" : "Add Pdf +"}
                </button>
              )}

              {show && (
                <div className="lecture-form">
                  <h2>Add Pdf</h2>
                  <form onSubmit={submitHandler}>
                    <label htmlFor="text">Title</label>
                    <input
                      type="text" value={title} onChange={e=>setTitle(e.target.value)} required/>

                    <label htmlFor="text">Description</label>
                    <input
                      type="text" value={description} onChange={e=>setDescription(e.target.value)} required/>

                    <input
                      type="file"
                      placeholder="choose file"
                      onChange={changePdfHandler}
                    
                      required
                    />
                      {imagePrev && (
                      <iframe
                        src={imagePrev}
                        alt=""
                        width={400}
                        height={300}
                        controls
                      />
                    )}

                     

                     <button
                      disabled={btnLoading}
                      type="submit"
                      className="common-btn"
                    >
                      {btnLoading ? "Please Wait..." : "Add"}
                    </button>
                    </form>
                    </div>
              )}

              {pdfs && pdfs.length > 0 ? (
                pdfs.map((e, i) => (
                  <>
                    <div
                      onClick={() => fetchPdf(e._id)}
                      key={i}
                      className={`Pdf-number ${
                        pdf._id === e._id && "active"
                      }`}
                    >
                      {i + 1}. {e.title}
                    </div>

                    {user && user.role === "admin" && (
                      <button
                        className="common-btn"
                        style={{ background: "red" }}
                         onClick={() => deletePdf(e._id)}
                      >
                        Delete
                      </button>
                    )}

                  </>
                   ))
              ) : (
                <p>No Pdfs Yet!</p>
              )}
            </div>
          </div>
             </>
      )}
    </>
        
      
  
  );
}

export default Pdf;
