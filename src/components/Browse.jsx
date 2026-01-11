import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import Job from "./Job";
import axios from "axios";

const Browse = () => {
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
		<div>
			<Navbar />
			<div className="max-w-7xl mx-auto my-10">
				<h1 className="font-bold text-xl my-10 ">
					Search Results ({jobs.length})
				</h1>
				{loading ? (
					<span>Loading...</span>
				) : jobs.length === 0 ? (
					<span>Job Not Found</span>
				) : (
					<div className="grid grid-cols-3 gap-4 ">
						{jobs.map((job) => (
							<Job key={job.id} job={job} />
						))}
					</div>
				)}
			</div>
		</div>
	);
};

export default Browse;
