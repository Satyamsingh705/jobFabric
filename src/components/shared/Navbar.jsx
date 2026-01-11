import React, { useEffect } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "../ui/avatar";
import { LogOut, User2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/authSlice";

const Navbar = () => {
	const { user } = useSelector((store) => store.auth);
	const dispatch = useDispatch();

	useEffect(() => {
		let cancelled = false;
		if (user) return;
		(async () => {
			try {
				const res = await axios.get(`${USER_API_END_POINT}/me`, { withCredentials: true });
				if (!cancelled && res?.data?.success) {
					dispatch(setUser(res.data));
				}
			} catch {
				// ignore
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [user, dispatch]);

	const handleLogout = async () => {
		try {
			await axios.post(`${USER_API_END_POINT}/logout`, null, { withCredentials: true });
		} finally {
			dispatch(setUser(null));
		}
	};
	return (
		<div className="bg-white">
			<div className="flex items-center justify-between mx-auto max-w-7xl h-16">
				<div>
					<h1 className="text-2xl font-bold">
						Job<span className="text-[#3b82f6]"> Fabric</span>
					</h1>
				</div>
				<div className="flex items-center gap-12">
					<ul className="flex font-medium items-center gap-5">
						<li>
							<Link to="/">Home</Link>
						</li>
						<li>
							<Link to="/jobs">Jobs</Link>
						</li>
						<li>
							<Link to="/browse">Browse</Link>
						</li>
						{user?.role === "ADMIN" ? (
							<li>
								<Link to="/admin">Admin</Link>
							</li>
						) : null}
					</ul>
					{!user ? (
						<div className="flex items-center gap-2">
							<Link to="/login">
								<Button variant="outline">Login</Button>
							</Link>
							<Link to="/signup">
								<Button className="bg-[#6A38C2] hover:bg-[#5106d2]">
									Signup
								</Button>
							</Link>
						</div>
					) : (
						<Popover>
							<PopoverTrigger asChild>
								<Avatar className="cursor-pointer">
									<AvatarImage
										src="https://github.com/shadcn.png"
										alt="@shadcn"
									/>
								</Avatar>
							</PopoverTrigger>
							<PopoverContent className="w-80">
								<div className="flex gap-4 space gap-y-2">
									<Avatar className="cursor-pointer">
										<AvatarImage
											src="https://github.com/shadcn.png"
											alt="@shadcn"
										/>
									</Avatar>
									<div>
										<h4 className="font-medium">{user?.fullName || "User"}</h4>
										<p className="text-sm text-muted-foreground">{user?.email}</p>
									</div>
								</div>
								<div className="flex flex-col my-2 text-gray-600">
									<div className="flex  w-fit items-center gap-2 cursor-pointer">
										<User2 />

										<Button variant="link">
											<Link to="/profile">View Profile</Link>
										</Button>
									</div>

									<div className="flex w-fit items-center gap-2 cursor-pointer" onClick={handleLogout}>
										<LogOut />
										<Button variant="link">Logout</Button>
									</div>
								</div>
							</PopoverContent>
						</Popover>
					)}
				</div>
			</div>
		</div>
	);
};

export default Navbar;
