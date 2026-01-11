import React, { useEffect, useState } from "react";
import LatestJobCards from "./LatestJobCards";
import axios from "axios";

const LatestJobs = () => {
	const [jobs, setJobs] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let cancelled = false;
		(async () => {
			try {
				const res = await axios.get("/api/jobs", { withCredentials: true });
				if (!cancelled) setJobs(res.data || []);
			} finally {
				if (!cancelled) setLoading(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, []);

	return (
		//mulitple job cards display hehe by raj mishra you have to do this 🎅
		<div className="max-w-7xl mx-auto my-20">
			<h1 className="text-4xl font-bold">
				<span className=" text-[#6A38C2]">Latest & Top</span> Job Openings
			</h1>
			<div className="grid grid-cols-3 gap-4 my-5">
				{loading ? (
					<span>Loading...</span>
				) : jobs.length === 0 ? (
					<span>No jobs yet</span>
				) : (
					jobs.slice(0, 6).map((job) => <LatestJobCards key={job.id} job={job} />)
				)}
			</div>
		</div>
	);
};

export default LatestJobs;
