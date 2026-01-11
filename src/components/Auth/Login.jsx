import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";
import { USER_API_END_POINT } from "@/utils/constant";

const Login = () => {
	const [input, setinput] = useState({
		email: "",
		password: "",

		role: "",
	});

	const { loading } = useSelector((store) => store.auth);
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const changeEventHandler = (e) => {
		setinput({ ...input, [e.target.name]: e.target.value });
	};

	const SubmitHandler = async (e) => {
		e.preventDefault();

		try {
			dispatch(setLoading(true));
			const payload = { email: input.email, password: input.password };
			const res = await axios.post(`${USER_API_END_POINT}/login`, payload, {
				headers: {
					"Content-Type": "application/json",
				},
				withCredentials: true,
			});
			if (res.data.success) {
				dispatch(setUser(res.data));
				navigate("/");
				toast.success(res.data.message || "Logged in");
			}
		} catch (error) {
			console.log(error);
			toast.error(error?.response?.data?.message || "Login failed");
		} finally {
			dispatch(setLoading(false));
		}
	};
	return (
		<div>
			<Navbar />
			<div className="flex items-center justify-center max-w-7xl mx-auto">
				<form
					onSubmit={SubmitHandler}
					className="w-1/2 border border-gray-200 rounded-md p-4 my-10"
				>
					<h1 className="font-bold text-xl mb-5 ">Login</h1>

					<div className="my-2"></div>

					<div className="my-2">
						<Label>Email</Label>
						<Input
							type="text"
							placeholder="Rajxmishra2003@gmail.com"
							value={input.email}
							name="email"
							onChange={changeEventHandler}
							className="placeholder:text-gray-400"
						/>
					</div>

					<div>
						<Label>Password</Label>
						<Input
							type="password"
							value={input.password}
							name="password"
							onChange={changeEventHandler}
							placeholder="***********"
							className="placeholder:text-gray-400"
						/>
					</div>

					<div className="flex items-center justify-between">
						<RadioGroup className="flex items-center gap-4 my-5">
							<div className="flex items-center space-x-2">
								<Input
									type="radio"
									name="role"
									value="Student"
									checked={input.role === "Student"}
									onChange={changeEventHandler}
									className="cursor-pointer"
								/>
								<Label htmlFor="option-one">Student</Label>
							</div>

							<div className="flex items-center space-x-2">
								<Input
									type="radio"
									name="role"
									value="Recruiter"
									checked={input.role === "Recruiter"}
									onChange={changeEventHandler}
									className="cursor-pointer"
								/>
								<Label htmlFor="option-two">Recruiter</Label>
							</div>
						</RadioGroup>
					</div>
					{loading ? (
						<Button className="w-full  my-4 ">
							{" "}
							<Loader2 className="mr-2 h-4 animate-spin" /> Please Wait{" "}
						</Button>
					) : (
						<Button
							type="submit"
							className="w-full my-4 bg-[#6A38C2] hover:bg-[#4a04c2]"
						>
							Login
						</Button>
					)}

					<span className="text-sm">
						Don't have an account?{" "}
						<Link to="/signup" className=" text-blue-700 hover:underline">
							Signup
						</Link>
					</span>
				</form>
			</div>
		</div>
	);
};

export default Login;
