import React, { useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";

const filterData = [
	{
		filterType: "Location",
		array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai", "Chennai"],
	},
	{
		filterType: "Industry",
		array: ["Tech", "Finance", "Healthcare", "Education", "Retail", "Manufacturing"], // Updated to proper industries
	},
	{
		filterType: "Salary",
		array: ["0-40k", "42-90k", "90k-2Lakh", "2-5Lakh"],
	},
];

const FilterCard = ({ onFilterChange }) => {
	const [selectedFilters, setSelectedFilters] = useState({
		location: "",
		industry: "",
		salary: "",
	});

	const handleFilterChange = (filterType, value) => {
		const newFilters = { ...selectedFilters, [filterType.toLowerCase()]: value };
		setSelectedFilters(newFilters);
		onFilterChange(newFilters);
	};

	return (
		<div className="w-full rounded-md p-3 bg-white">
			<h1 className="font-bold text-lg">Filter Jobs</h1>
			<hr className="mt-3" />
			{filterData.map((data, index) => (
				<div key={index} className="mb-4">
					<h1 className="font-bold text-lg">{data.filterType}</h1>
					<RadioGroup
						value={selectedFilters[data.filterType.toLowerCase()]}
						onValueChange={(value) => handleFilterChange(data.filterType, value)}
					>
						{data.array.map((item, idx) => (
							<div
								key={idx}
								className="flex items-center space-x-2 my-2 cursor-pointer"
								onClick={() => {
									const current = selectedFilters[data.filterType.toLowerCase()];
									handleFilterChange(data.filterType, current === item ? "" : item);
								}}
							>
								<RadioGroupItem value={item} />
								<Label>{item}</Label>
							</div>
						))}
					</RadioGroup>
				</div>
			))}
		</div>
	);
};

export default FilterCard;
