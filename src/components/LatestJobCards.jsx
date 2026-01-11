import React from "react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";


const LatestJobCards = ({ job }) => {
	const navigate = useNavigate();
	if (!job) return null;
	const positionsLabel = job.positions ? `${job.positions} Positions` : "Positions";
	return (
		<div
			className="p-5 rounded-md  shadow-xl bg-white border border-gray-100 cursor-pointer"
			onClick={() => navigate(`/description/${job.id}`)}
		>
			<div>
				<h1 className="font-medium text-lg">{job.companyName || "Company"}</h1>
				<p className="text-sm  text-gray-500">{job.location || ""}</p>
			</div>
			<div>
				<h1 className="font-bold text-lg my-2">{job.title}</h1>
				<p className="text-sm text-gray-600 line-clamp-3">{job.description}</p>
			</div>
			<div className="flex items-center gap-2 mt-4">
				<Badge className="text-blue-700 font-bold " variant="ghost">
					{positionsLabel}
				</Badge>
				<Badge className=" text-[#F83002]  font-bold " variant="ghost">
					{job.jobType || ""}
				</Badge>
				<Badge className="text-[#7209B7]   font-bold " variant="ghost">
					{job.salary || ""}
				</Badge>
			</div>
		</div>
	);
};

export default LatestJobCards;
