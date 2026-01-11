import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import FilterCard from "./FilterCard";
import Job from "./Job";
import axios from "axios";

const Jobs = () => {
	const [jobs, setJobs] = useState([]);
	const [loading, setLoading] = useState(true);
	const [filters, setFilters] = useState({ location: "", industry: "", salary: "" });

	const fetchJobs = async (currentFilters) => {
		setLoading(true);
		try {
			const params = new URLSearchParams();
			if (currentFilters.location) params.append("location", currentFilters.location);
			if (currentFilters.industry) params.append("industry", currentFilters.industry);
			if (currentFilters.salary) params.append("salary", currentFilters.salary);
			const query = params.toString();
			const url = query ? `/api/jobs?${query}` : "/api/jobs";
			const res = await axios.get(url, { withCredentials: true });
			setJobs(res.data || []);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchJobs(filters);
	}, [filters]);

	return (
		<div>
			<Navbar />

			<div className="max-w-7xl mx-auto mt-5">
				<div className="flex gap-5">
					<div className="w-[20%]">
						<FilterCard onFilterChange={setFilters} />
					</div>
					{loading ? (
						<span>Loading...</span>
					) : jobs.length <= 0 ? (
						<span>Job Not Found</span>
					) : (
						<div className="flex-1 h-[88vh] overflow-y-auto pb-5">
							<div className="grid grid-cols-3 gap-6">
								{jobs.map((job) => (
									<div key={job.id}>
										<Job job={job} />
									</div>
								))}
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default Jobs;
