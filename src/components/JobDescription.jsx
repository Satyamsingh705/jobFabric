import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useParams } from "react-router-dom";
import axios from "axios";

const JobDescription = () => {
	const { id } = useParams();
	const [job, setJob] = useState(null);
	const [loading, setLoading] = useState(true);
	const isApplied = false;

	useEffect(() => {
		let cancelled = false;
		(async () => {
			try {
				const res = await axios.get(`/api/jobs/${id}`, { withCredentials: true });
				if (!cancelled) setJob(res.data);
			} finally {
				if (!cancelled) setLoading(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [id]);

	if (loading) {
		return <div className="max-w-7xl mx-auto my-10">Loading...</div>;
	}
	if (!job) {
		return <div className="max-w-7xl mx-auto my-10">Job not found</div>;
	}

	const createdDate = job.createdAt ? new Date(job.createdAt) : null;
	return (
		<div className="max-w-7xl mx-auto my-10">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-xl font-bold">{job.title}</h1>
					<div className="flex items-center gap-2 mt-4">
						<Badge className="text-blue-700 font-bold " variant="ghost">
							{job.location}
						</Badge>
						<Badge className=" text-[#F83002]  font-bold " variant="ghost">
							{job.jobType || ""}
						</Badge>
						<Badge className="text-[#7209B7]   font-bold " variant="ghost">
							{job.salary || ""}
						</Badge>
					</div>
				</div>

				<Button
					disabled={isApplied}
					className={`rounded-lg ${isApplied ? "bg-gray-600 cursor-not-allowed" : "bg-[#7209B7] hover:bg-[#5203db]"}`}
				>
					{isApplied ? "Already Applied " : "Apply Now"}
				</Button>
			</div>
			<h1 className="border-b-2 border-b-gray-300 font-medium py-4 ">
				Job Description
			</h1>
			<div className="my-4">
				<h1 className="font-bold my-1">
					Role: <span className="pl-4 font-normal text-gray-800">{job.title}</span>
				</h1>
				<h1 className="font-bold my-1">
					Location:{" "}
					<span className="pl-4 font-normal text-gray-800">{job.location}</span>
				</h1>
				<h1 className="font-bold my-1">
					Descrpition :
					<span className="pl-4 font-normal text-gray-800">{job.description}</span>
				</h1>
				<h1 className="font-bold my-1">
					Salary <span className="pl-4 font-normal text-gray-800">{job.salary || ""}</span>
				</h1>
				<h1 className="font-bold my-1">
					Posted Date:{" "}
					<span className="pl-4 font-normal text-gray-800">
						{createdDate ? createdDate.toLocaleDateString() : ""}
					</span>
				</h1>
			</div>
		</div>
	);
};

export default JobDescription;
