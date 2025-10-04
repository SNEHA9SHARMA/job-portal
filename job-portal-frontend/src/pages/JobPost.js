import {useState,useEffect} from "react";
import{useNavigate} from "react-router-dom";

export default function JobPost(){
    const navigate=useNavigate();
    const [jobs,setJobs]=useState([]);
    const [editingJob, setEditingJob]=useState(null);
    const [formData,setFormData]=useState({
        title: "",
        company:"",
        location:"",
        description:"",
    });

}