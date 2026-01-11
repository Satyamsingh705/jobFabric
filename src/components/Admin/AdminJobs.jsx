import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import axios from "axios";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { toast } from "sonner";

const emptyForm = {
  title: "",
  companyName: "",
  location: "",
  jobType: "",
  salary: "",
  description: "",
};

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [me, setMe] = useState(null);

  const loadJobs = async () => {
    const res = await axios.get("/api/jobs", { withCredentials: true });
    setJobs(res.data || []);
  };

  useEffect(() => {
    (async () => {
      try {
        try {
          const resMe = await axios.get("/api/auth/me", { withCredentials: true });
          if (resMe?.data?.success) setMe(resMe.data);
        } catch {
          setMe(null);
        }
        await loadJobs();
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/admin/jobs", form, { withCredentials: true });
      toast.success("Job created");
      setForm(emptyForm);
      setJobs([res.data, ...jobs]);
    } catch (error) {
      const status = error?.response?.status;
      const msg = error?.response?.data?.message;
      const fieldErrors = error?.response?.data?.errors;
      if (fieldErrors && typeof fieldErrors === "object") {
        const details = Object.entries(fieldErrors)
          .map(([k, v]) => `${k}: ${v}`)
          .join(" | ");
        toast.error(details);
        return;
      }
      toast.error(msg || (status ? `Create failed (HTTP ${status})` : "Create failed"));
    }
  };

  const onDelete = async (id) => {
    try {
      await axios.delete(`/api/admin/jobs/${id}`, { withCredentials: true });
      toast.success("Deleted");
      setJobs(jobs.filter((j) => j.id !== id));
    } catch (error) {
      toast.error(error?.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto my-10">
        <h1 className="text-2xl font-bold mb-6">Admin: Jobs</h1>

        <div className="mb-4 text-sm text-gray-600">
          {me?.success ? (
            <span>
              Logged in as <b>{me.email}</b> ({me.role})
            </span>
          ) : (
            <span>
              Not logged in. Please login as admin to create jobs.
            </span>
          )}
        </div>

        <form onSubmit={onSubmit} className="border rounded-md p-4 mb-10">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Title</Label>
              <Input name="title" value={form.title} onChange={onChange} required />
            </div>
            <div>
              <Label>Company</Label>
              <Input name="companyName" value={form.companyName} onChange={onChange} />
            </div>
            <div>
              <Label>Location</Label>
              <Input name="location" value={form.location} onChange={onChange} required />
            </div>
            <div>
              <Label>Job Type</Label>
              <Input name="jobType" value={form.jobType} onChange={onChange} placeholder="Full-time" />
            </div>
            <div>
              <Label>Salary</Label>
              <Input name="salary" value={form.salary} onChange={onChange} placeholder="12 LPA" />
            </div>
            <div className="col-span-2">
              <Label>Description</Label>
              <textarea
                name="description"
                value={form.description}
                onChange={onChange}
                className="w-full border rounded-md p-2"
                rows={5}
                required
              />
            </div>
          </div>
          <Button type="submit" className="mt-4 bg-[#6A38C2] hover:bg-[#4a04c2]">
            Create Job
          </Button>
        </form>

        {loading ? (
          <div>Loading...</div>
        ) : jobs.length === 0 ? (
          <div>No jobs yet.</div>
        ) : (
          <div className="space-y-3">
            {jobs.map((job) => (
              <div key={job.id} className="border rounded-md p-4 flex items-center justify-between">
                <div>
                  <div className="font-bold">{job.title}</div>
                  <div className="text-sm text-gray-600">
                    {(job.companyName || "Company") + " • " + job.location}
                  </div>
                </div>
                <Button variant="outline" onClick={() => onDelete(job.id)}>
                  Delete
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminJobs;
