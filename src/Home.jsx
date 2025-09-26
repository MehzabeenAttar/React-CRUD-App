import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const Home = () => {

    const navigate = useNavigate()

    const[data,Setdata] = useState([])

    useEffect(()=>{
        axios.get('http://localhost:3000/users')
        .then((reponse)=>{
            Setdata(reponse.data)
        })
    },[])

    //for adding

    const[info,SetInfo] = useState({
        name : '',
        email : '',
        contact : ''
    })

    const handlesubmit = (e) => {

        const numericIds = data.map(u => Number(u.id)).filter(id => !isNaN(id));
        const maxId = numericIds.length > 0 ? Math.max(...numericIds) : 0;

        const newUser = {
            ...info,
            id: maxId + 1
        };

        e.preventDefault()
        axios.post('http://localhost:3000/users',info)
        .then((reponse)=>{
            alert('Data saved successfully')
            location.reload()
        })
    }

    // for editing
    // const param = useParams()
    // const id = param.id

    const[editdata,Seteditdata] = useState({
        name : '',
        email : '',
        contact : ''
    })

    // useEffect(()=>{
    //     axios.get('https://localhost:3000/users/'+id)
    //     .then((response)=>{
    //         alert('Data updated successfully')
    //     })
    // },[])

    const[editId,SeteditId] = useState()

    const handleedit = (e) =>{
        e.preventDefault()
        axios.put(`http://localhost:3000/users/${editId}`,editdata)
        .then((response)=>{
            alert('Data updated succesfully')
            location.reload()
        })
    }

    //for deleting
    const handledelete =(id) =>{
        const confirm = window.confirm('Are you sure you want to Delete')
        if(confirm){
            axios.delete(`http://localhost:3000/users/${id}`)
            .then((response)=>{
                alert('Deleted Successfully')
                location.reload()
            })
        }
    }

    //pagination code 
    const [currentpage, Setcurrenetpage] = useState(1)
    const [postperpage, Setpostperpage] = useState(5)
    const indexoflastpost = currentpage * postperpage
    const indexoffirstpost = indexoflastpost - postperpage
    const totalpages = Math.ceil(data.length / postperpage) 
    const currentposts = data.slice(indexoffirstpost, indexoflastpost) 

    const handlepageclick = (pagenum) => {
        Setcurrenetpage(pagenum)
    }

    const handleprevious = () => {
        Setcurrenetpage((previousvalue) => Math.max(previousvalue - 1, 1))
    }

    const handlenext = () => {
        Setcurrenetpage((previousvalue) => Math.min(previousvalue + 1, totalpages))
    }

  return (
    <>
    <div className='container-xl'>
        <div className="table-responsive">
            <div className="table-wrapper">
                <div className="table-title">
                    <div className="row">
                        <div className="col-sm-6">
                            <h2>Manage <b> User Information</b></h2>
                        </div>
                        <div className="col-sm-6">
                            <a href="#addEmployeeModal" className="btn btn-success" data-toggle="modal">
                                <i className="material-icons">&#xE147;</i> <span>Add New User</span>
                            </a>
                        </div>
                    </div>
                </div>
                <table className="table table-striped table-hover">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                    {
                        currentposts.map((item) => {
                            return (
                                <tr key={item.id}>
                                    <td>{item.name}</td>
                                    <td>{item.email}</td>
                                    <td>{item.contact}</td>
                                    <td style={{display:'flex'}}>
                                        <a href="#viewEmployeeModal" className="edit" data-toggle="modal">
                                            <i className="material-icons" data-toggle="tooltip" onClick={()=>{Seteditdata(item)}}>&#xE8F4;</i>
                                        </a>
							            <a href="#editEmployeeModal" className="edit" data-toggle="modal">
                                            <i className="material-icons" data-toggle="tooltip" onClick={()=>{SeteditId(item.id);Seteditdata(item)}}>&#xE254;</i>
                                        </a>
							            <a href="#deleteEmployeeModal" className="delete" data-toggle="modal">
                                            <i className="material-icons" data-toggle="tooltip" title="Delete" onClick={()=>{handledelete(item.id)}}>&#xE872;</i>
                                        </a>
						            </td>
                                </tr> 
                            )
                        })
                    }
                        
                    </tbody>
                </table>
                
                <div className='pagination d-flex gap-2'>
                    <button className='btn btn-primary' onClick={handleprevious} disabled={currentpage === 1} style={{background:'none',color:'black',border:'none'}}>Previous</button>
                        {
                        Array.from({ length: totalpages }, (_, index) => (
                            <button className={`btn btn-info ${currentpage === index + 1 ? 'Active' : ''}`} onClick={() => { handlepageclick(index + 1) }}>{index + 1}</button>
                        ))
                        }
                    <button className='btn btn-primary' onClick={handlenext} disabled={currentpage === totalpages} style={{background:'none',color:'black',border:'none'}}>Next</button>
                </div>
            </div>
        </div>        
    </div>

{/* add code */}
    <div id="addEmployeeModal" className="modal fade">
        <div className="modal-dialog">
            <div className="modal-content">
                <form onSubmit={handlesubmit}>
                    <div className="modal-header">
                        <h4 className="modal-title">Add User</h4>
                        <button type="button" className="close" data-dismiss="modal" aria-hidden="true">&times;</button>
                    </div>
                    <div className="modal-body">
                        <div className="form-group">
                            <label htmlFor='name'>Name</label>
                            <input type="text" name='name' className="form-control" onChange={e => SetInfo({ ...info, name: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" className="form-control" name='email' onChange={e => SetInfo({ ...info, email: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Phone</label>
                            <input type="text" className="form-control" name='contact' onChange={e => SetInfo({ ...info, contact: e.target.value })} required />
                        </div>
                    </div>
                    <div className="modal-footer">
                        <input type="button" className="btn btn-default" data-dismiss="modal" value="Cancel" />
                        <input type="submit" name='submit' className="btn btn-success" value="Add" />
                    </div>
                </form>
            </div>
        </div>
    </div>

{/* Add done */}

{/* edit code */}
    <div id="editEmployeeModal" className="modal fade">
        <div className="modal-dialog">
            <div className="modal-content">
                <form onSubmit={handleedit}>
                    <div className="modal-header">
                        <h4 className="modal-title">Edit User Info</h4>
                        <button type="button" className="close" data-dismiss="modal" aria-hidden="true">&times;</button>
                    </div>
                    <div className="modal-body">
                        <div className="form-group">
                            <label>Name</label>
                            <input type="text" className="form-control" value={editdata.name} onChange={e => Seteditdata({ ...editdata, name: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" className="form-control" value={editdata.email} onChange={e => Seteditdata({ ...editdata, email: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Phone</label>
                            <input type="text" className="form-control" value={editdata.contact} onChange={e => Seteditdata({ ...editdata, contact: e.target.value })} required />
                        </div>
                    </div>
                    <div className="modal-footer">
                        <input type="button" className="btn btn-default" data-dismiss="modal" value="Cancel" />
                        <input type="submit" name='submit' className="btn btn-info" value="Save" />
                    </div>
                </form>
            </div>
        </div>
    </div>
{/* edit done */}

{/* view code */}
    <div id="viewEmployeeModal" className="modal fade">
        <div className="modal-dialog">
            <div className="modal-content">
                <form onSubmit={handleedit}>
                    <div className="modal-header">
                        <h4 className="modal-title">View User Info</h4>
                        <button type="button" className="close" data-dismiss="modal" aria-hidden="true">&times;</button>
                    </div>
                    <div className="modal-body">
                        <div className="form-group">
                            <label>Name</label> : {editdata.name}
                        </div>
                        <div className="form-group">
                            <label>Email</label> : {editdata.email}
                        </div>
                        <div className="form-group">
                            <label>Phone</label> : {editdata.contact}
                        </div>
                    </div>
                    <div className="modal-footer">
                        <input type="button" className="btn btn-default" data-dismiss="modal" value="Cancel" />
                    </div>
                </form>
            </div>
        </div>
    </div>

{/* view done */}

    </>


    
  )
}

export default Home
