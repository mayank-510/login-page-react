import React, { useContext, useEffect, useState } from 'react';
import { NavLink, useParams, useNavigate } from 'react-router-dom';
import { updatedata } from "./context/ContextProvider"; 
 // JSX extension nahi lagani



const Edit = () => {
  const { updata, setUPdata } = useContext(updatedata);
  const navigate = useNavigate();
  const { id } = useParams();

  const [inpval, setINP] = useState({
    name: "", email: "", age: "", mobile: "", work: "", add: "", desc: ""
  });

  const setdata = (e) => {
    const { name, value } = e.target;
    setINP(prev => ({ ...prev, [name]: value }));
  };

  const getdata = async () => {
    try {
      const res = await fetch(`/induser/${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" }
      });
      const data = await res.json();
      if (!(res.status === 422 || !data)) setINP(data[0]);
    } catch (err) { console.log(err); }
  };

  useEffect(() => { getdata(); }, [id]);

  const updateuser = async (e) => {
    e.preventDefault();
    const { name, email, work, add, mobile, desc, age } = inpval;

    try {
      const res2 = await fetch(`/updateuser/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, work, add, mobile, desc, age })
      });
      const data2 = await res2.json();
      if (res2.status === 422 || !data2) alert("Fill all data");
      else { setUPdata(data2); navigate("/"); }
    } catch (err) { console.log(err); }
  };

  return (
    <div className="container">
      <NavLink to="/">Home</NavLink>
      <form className="mt-4">
        <div className="row">
          {/** Name Field **/}
          <div className="mb-3 col-lg-6 col-md-6 col-12">
            <label htmlFor="nameInput" className="form-label">Name</label>
            <input type="text" value={inpval.name} onChange={setdata} name="name" className="form-control" id="nameInput" />
          </div>

          {/** Email Field **/}
          <div className="mb-3 col-lg-6 col-md-6 col-12">
            <label htmlFor="emailInput" className="form-label">Email</label>
            <input type="email" value={inpval.email} onChange={setdata} name="email" className="form-control" id="emailInput" />
          </div>

          {/** Age Field **/}
          <div className="mb-3 col-lg-6 col-md-6 col-12">
            <label htmlFor="ageInput" className="form-label">Age</label>
            <input type="text" value={inpval.age} onChange={setdata} name="age" className="form-control" id="ageInput" />
          </div>

          {/** Mobile Field **/}
          <div className="mb-3 col-lg-6 col-md-6 col-12">
            <label htmlFor="mobileInput" className="form-label">Mobile</label>
            <input type="number" value={inpval.mobile} onChange={setdata} name="mobile" className="form-control" id="mobileInput" />
          </div>

          {/** Work Field **/}
          <div className="mb-3 col-lg-6 col-md-6 col-12">
            <label htmlFor="workInput" className="form-label">Work</label>
            <input type="text" value={inpval.work} onChange={setdata} name="work" className="form-control" id="workInput" />
          </div>

          {/** Address Field **/}
          <div className="mb-3 col-lg-6 col-md-6 col-12">
            <label htmlFor="addInput" className="form-label">Address</label>
            <input type="text" value={inpval.add} onChange={setdata} name="add" className="form-control" id="addInput" />
          </div>

          {/** Description Field **/}
          <div className="mb-3 col-12">
            <label htmlFor="descInput" className="form-label">Description</label>
            <textarea name="desc" value={inpval.desc} onChange={setdata} className="form-control" id="descInput" rows="5"></textarea>
          </div>

          <button type="submit" onClick={updateuser} className="btn btn-primary">Submit</button>
        </div>
      </form>
    </div>
  );
};

export default Edit;
