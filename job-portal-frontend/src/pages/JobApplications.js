import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./JobApplications.css";

export default function JobApplication() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data));
  }, []);

  const handleApply = (jobId) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      navigate("/register");
      return;
    }
    navigate(`/apply/${jobId}`);
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title &&
      (job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (job.company_name &&
          job.company_name.toLowerCase().includes(searchTerm.toLowerCase())));
    const matchesLocation = locationFilter
      ? job.location.toLowerCase() === locationFilter.toLowerCase()
      : true;
    return matchesSearch && matchesLocation;
  });

  return (
    <div className="p-6">
      <h2 className="text-x1 font-bold mb-4">Available Jobs</h2>
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by job title or company"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2"
        />
        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="border p-2"
        >
          <option value="">All Locations</option>
          <option value="Gurugram">Gurugram</option>
          <option value="Kolkata">Kolkata</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Chennai">Chennai</option>
        </select>
      </div>

      {filteredJobs.length === 0 ? (
        <p>No jobs match your filters</p>
      ) : (
        <ul className="space-y-3">
          {filteredJobs.map((job) => (
            <li key={job.job_id} className="jobContainer_JobApp">
              <div className="JobDescri">
                <h3 className="font-semibold">{job.title}</h3>
                <p className="text-sm">
                  <span className="companyName" style={{ color: "red" }}>
                    <b>{job.company_name}</b>
                  </span>
                  -{job.location}
                </p>
                <p className="text-xs text-gray-600">{job.description}</p>
              </div>

              {/* Swipe to Apply */}
              <SwipeToApply onApply={() => handleApply(job.job_id)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SwipeToApply({ onApply }) {
  const btnRef = useRef(null);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const startDrag = (clientX) => {
    draggingRef.current = true;
    if (btnRef.current) btnRef.current.style.transition = "none";
  };

const stopDrag = () => {
    if (!containerRef.current || !btnRef.current) return;
    draggingRef.current = false;

    const containerWidth = containerRef.current.offsetWidth;
    const buttonWidth = btnRef.current.offsetWidth;
    const maxX = containerWidth - buttonWidth;
    const currentX =
      parseFloat(btnRef.current.style.transform.replace("translateX(", "").replace("px)", "")) || 0;

    if (currentX >= maxX * 0.8) {
      btnRef.current.style.transition = "transform 0.3s ease";
      btnRef.current.style.transform = `translateX(${maxX}px)`;
      containerRef.current.style.background = "linear-gradient(to right, green 100%, #f0f0f0 0%)";
      onApply?.();
    } else {
      btnRef.current.style.transition = "transform 0.3s ease";
      btnRef.current.style.transform = `translateX(0px)`;
      containerRef.current.style.background = "linear-gradient(to right, red 0%, #f0f0f0 0%)";
    }
  };

  const onDrag = (clientX) => {
    if (!draggingRef.current || !containerRef.current || !btnRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const containerWidth = containerRef.current.offsetWidth;
    const buttonWidth = btnRef.current.offsetWidth;
    const maxX = containerWidth - buttonWidth;

    let newX = clientX - containerRect.left - buttonWidth / 2;
    if (newX < 0) newX = 0;
    if (newX > maxX) newX = maxX;

    btnRef.current.style.transform = `translateX(${newX}px)`;

    // Progress percentage (0 → 100)
    const progress = (newX / maxX) * 100;

   let gradient;

if (progress < 30) {
  // mostly red
  gradient = `linear-gradient(to right, red 0%, red ${progress}%, #f0f0f0 ${progress}%)`;
} else if (progress < 60) {
  // red → orange
  gradient = `linear-gradient(to right, red 0%, orange ${progress}%, #f0f0f0 ${progress}%)`;
} else if (progress < 80) {
  // red → orange → yellow
  gradient = `linear-gradient(to right, red 0%, orange ${progress*0.4}%, yellow ${progress}%, #f0f0f0 ${progress}%)`;
} else {
  // red → orange → yellow → green
  gradient = `linear-gradient(to right, red 0%, orange ${progress*0.3}%, yellow ${progress*0.5}%, aquamarine ${progress*0.7}%,green ${progress*0.9}%, #f0f0f0 ${progress}%)`;
}

containerRef.current.style.background = gradient;};
  useEffect(() => {
    const handleMouseMove = (e) => onDrag(e.clientX);
    const handleTouchMove = (e) => onDrag(e.touches[0].clientX);

    const handleMouseDown = (e) => startDrag(e.clientX);
    const handleTouchStart = (e) => startDrag(e.touches[0].clientX);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", stopDrag);

    if (btnRef.current) {
      btnRef.current.addEventListener("mousedown", handleMouseDown);
      btnRef.current.addEventListener("touchstart", handleTouchStart);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", stopDrag);

      if (btnRef.current) {
        btnRef.current.removeEventListener("mousedown", handleMouseDown);
        btnRef.current.removeEventListener("touchstart", handleTouchStart);
      }
    };
  }, []);

  return (
    <div className="swipe-container" ref={containerRef}>
      <span className="swipe-label">Slide to Apply</span>
      <div ref={btnRef} className="swipe-button">⇨</div>
    </div>
  );
}