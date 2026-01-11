import { Bookmark } from "lucide-react";
import React from "react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const Job = ({ job }) => {
	const navigate = useNavigate();
	if (!job) return null;
	const createdDate = job.createdAt ? new Date(job.createdAt) : null;
	const positionsLabel = job.positions ? `${job.positions} Positions` : "Positions";
	return (
		<div className="p-5 rounded-md  shadow-xl bg-white border border-gray-100">
			<div className="flex items-center  justify-between">
				<p className="text-sm text-gray-500">
					{createdDate ? createdDate.toLocaleDateString() : ""}
				</p>
				<Button variant="outline" className="rounded-full" size="icon">
					<Bookmark />
				</Button>
			</div>

			<div className="flex items-center gap-2 my-2">
				<Button className="p-6" variant="outline" size="icon">
					<Avatar>
						<AvatarImage src="https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600w-2174926871.jpg" />
					</Avatar>
				</Button>
				<div>
					<h1 className="text-lg font-medium">{job.companyName || "Company"}</h1>
					<p className="text-sm text-gray-500">{job.location}</p>
				</div>
			</div>
			<div></div>
			<h1 className="text-lg font-bold my-2">{job.title}</h1>
			<p className="text-sm text-gray-600 line-clamp-3">{job.description}</p>
			<div></div>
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
			<div className="flex items-center gap-4 mt-4">
				<Button
					onClick={() => navigate(`/description/${job.id}`)}
					variant="outline"
				>
					Details
				</Button>

				<Button className="bg-[#7209B7]">Save for Later</Button>
			</div>
		</div>
	);
};

export default Job;
