import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../shared/Navbar";
import axios from "axios";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { toast } from "sonner";

const TabButton = ({ active, children, onClick }) => (
  <button
    onClick={onClick}
    className={
      "px-3 py-2 rounded-md text-sm border " +
      (active ? "bg-[#6A38C2] text-white border-[#6A38C2]" : "bg-white text-gray-700 border-gray-200")
    }
    type="button"
  >
    {children}
  </button>
);

const emptyJob = {
  title: "",
  companyName: "",
  location: "",
  industry: "",
  positions: 1,
  jobType: "",
  salary: "",
  description: "",
};

const LookupManager = ({ title, listPath, createPath, deletePath, valueKey = "value" }) => {
  const [items, setItems] = useState([]);
  const [value, setValue] = useState("");

  const load = async () => {
    const res = await axios.get(listPath, { withCredentials: true });
    setItems(res.data || []);
  };

  useEffect(() => {
    load();
  }, [listPath]);

  const onCreate = async (e) => {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    try {
      const res = await axios.post(createPath, { value: v }, { withCredentials: true });
      setItems([...items, res.data]);
      setValue("");
      toast.success(`${title} added`);
    } catch (error) {
      toast.error(error?.response?.data?.message || `Failed to add ${title}`);
    }
  };

  const onDelete = async (id) => {
    try {
      await axios.delete(deletePath.replace(":id", id), { withCredentials: true });
      setItems(items.filter((i) => i.id !== id));
      toast.success("Deleted");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="border rounded-md p-4">
      <h2 className="text-lg font-bold mb-3">{title}</h2>
      <form onSubmit={onCreate} className="flex gap-2 mb-4">
        <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder={`Add ${title}`} />
        <Button type="submit" className="bg-[#6A38C2] hover:bg-[#4a04c2]">
          Add
        </Button>
      </form>

      {items.length === 0 ? (
        <div className="text-sm text-gray-600">No {title} yet.</div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between border rounded-md p-2">
              <div className="text-sm">{item[valueKey]}</div>
              <Button variant="outline" onClick={() => onDelete(item.id)}>
                Delete
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const AdminPanel = () => {
  const [tab, setTab] = useState("jobs");
  const [me, setMe] = useState(null);

  // lookups for job dropdowns
  const [locations, setLocations] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [salaries, setSalaries] = useState([]);

  const [jobs, setJobs] = useState([]);
  const [jobForm, setJobForm] = useState(emptyJob);
  const [loadingJobs, setLoadingJobs] = useState(true);

  const loadMe = async () => {
    try {
      const resMe = await axios.get("/api/auth/me", { withCredentials: true });
      if (resMe?.data?.success) setMe(resMe.data);
      else setMe(null);
    } catch {
      setMe(null);
    }
  };

  const loadLookups = async () => {
    const [l, i, s] = await Promise.all([
      axios.get("/api/locations", { withCredentials: true }),
      axios.get("/api/industries", { withCredentials: true }),
      axios.get("/api/salaries", { withCredentials: true }),
    ]);
    setLocations(l.data || []);
    setIndustries(i.data || []);
    setSalaries(s.data || []);
  };

  const loadJobs = async () => {
    const res = await axios.get("/api/jobs", { withCredentials: true });
    setJobs(res.data || []);
  };

  useEffect(() => {
    (async () => {
      await loadMe();
      await loadLookups();
      try {
        await loadJobs();
      } finally {
        setLoadingJobs(false);
      }
    })();
  }, []);

  const onJobChange = (e) => {
    const { name, value } = e.target;
    if (name === "positions") {
      setJobForm({ ...jobForm, positions: value === "" ? "" : Number(value) });
      return;
    }
    setJobForm({ ...jobForm, [name]: value });
  };

  const onCreateJob = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/admin/jobs", jobForm, { withCredentials: true });
      toast.success("Job created");
      setJobs([res.data, ...jobs]);
      setJobForm(emptyJob);
    } catch (error) {
      const fieldErrors = error?.response?.data?.errors;
      if (fieldErrors && typeof fieldErrors === "object") {
        toast.error(Object.entries(fieldErrors).map(([k, v]) => `${k}: ${v}`).join(" | "));
        return;
      }
      toast.error(error?.response?.data?.message || "Create failed");
    }
  };

  const onDeleteJob = async (id) => {
    try {
      await axios.delete(`/api/admin/jobs/${id}`, { withCredentials: true });
      toast.success("Job deleted");
      setJobs(jobs.filter((j) => j.id !== id));
    } catch (error) {
      toast.error(error?.response?.data?.message || "Delete failed");
    }
  };

  const locationValues = useMemo(() => locations.map((x) => x.value), [locations]);
  const industryValues = useMemo(() => industries.map((x) => x.value), [industries]);
  const salaryValues = useMemo(() => salaries.map((x) => x.value), [salaries]);

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto my-10">
        <h1 className="text-2xl font-bold mb-2">Admin Panel</h1>
        <div className="mb-6 text-sm text-gray-600">
          {me?.success ? (
            <span>
              Logged in as <b>{me.email}</b> ({me.role})
            </span>
          ) : (
            <span>Not logged in. Login as admin to manage website data.</span>
          )}
        </div>

        <div className="flex gap-2 mb-6">
          <TabButton active={tab === "jobs"} onClick={() => setTab("jobs")}>
            Jobs
          </TabButton>
          <TabButton active={tab === "locations"} onClick={() => setTab("locations")}>
            Locations
          </TabButton>
          <TabButton active={tab === "industries"} onClick={() => setTab("industries")}>
            Industries
          </TabButton>
          <TabButton active={tab === "salaries"} onClick={() => setTab("salaries")}>
            Salary
          </TabButton>
        </div>

        {tab === "jobs" ? (
          <div className="grid grid-cols-2 gap-6">
            <div className="border rounded-md p-4">
              <h2 className="text-lg font-bold mb-3">Create Job</h2>
              <form onSubmit={onCreateJob} className="space-y-3">
                <div>
                  <Label>Company Name</Label>
                  <Input name="companyName" value={jobForm.companyName} onChange={onJobChange} placeholder="Company Name" />
                </div>

                <div>
                  <Label>Location</Label>
                  <select
                    name="location"
                    value={jobForm.location}
                    onChange={onJobChange}
                    className="w-full border rounded-md p-2"
                    required
                  >
                    <option value="">Select location</option>
                    {locationValues.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label>Industry</Label>
                  <select
                    name="industry"
                    value={jobForm.industry}
                    onChange={onJobChange}
                    className="w-full border rounded-md p-2"
                  >
                    <option value="">Select industry</option>
                    {industryValues.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label>Job Title</Label>
                  <Input name="title" value={jobForm.title} onChange={onJobChange} required placeholder="Job Title" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Positions</Label>
                    <Input type="number" min={1} name="positions" value={jobForm.positions} onChange={onJobChange} />
                  </div>
                  <div>
                    <Label>Job Type</Label>
                    <Input name="jobType" value={jobForm.jobType} onChange={onJobChange} placeholder="Full-time" />
                  </div>
                </div>

                <div>
                  <Label>Salary</Label>
                  <select
                    name="salary"
                    value={jobForm.salary}
                    onChange={onJobChange}
                    className="w-full border rounded-md p-2"
                  >
                    <option value="">Select salary</option>
                    {salaryValues.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label>Description</Label>
                  <textarea
                    name="description"
                    value={jobForm.description}
                    onChange={onJobChange}
                    className="w-full border rounded-md p-2"
                    rows={5}
                    required
                  />
                </div>

                <Button type="submit" className="bg-[#6A38C2] hover:bg-[#4a04c2]">
                  Create Job
                </Button>

                <div className="text-xs text-gray-500">
                  Tip: add Locations/Industries/Salary options from other tabs.
                </div>
              </form>
            </div>

            <div className="border rounded-md p-4">
              <h2 className="text-lg font-bold mb-3">Jobs</h2>
              {loadingJobs ? (
                <div>Loading...</div>
              ) : jobs.length === 0 ? (
                <div className="text-sm text-gray-600">No jobs yet.</div>
              ) : (
                <div className="space-y-2">
                  {jobs.map((job) => (
                    <div key={job.id} className="border rounded-md p-3 flex items-center justify-between">
                      <div>
                        <div className="font-bold">{job.title}</div>
                        <div className="text-sm text-gray-600">
                          {(job.companyName || "Company") + " • " + job.location}
                        </div>
                      </div>
                      <Button variant="outline" onClick={() => onDeleteJob(job.id)}>
                        Delete
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : null}

        {tab === "locations" ? (
          <LookupManager title="Locations" listPath="/api/locations" createPath="/api/admin/locations" deletePath="/api/admin/locations/:id" />
        ) : null}

        {tab === "industries" ? (
          <LookupManager title="Industries" listPath="/api/industries" createPath="/api/admin/industries" deletePath="/api/admin/industries/:id" />
        ) : null}

        {tab === "salaries" ? (
          <LookupManager title="Salary Options" listPath="/api/salaries" createPath="/api/admin/salaries" deletePath="/api/admin/salaries/:id" />
        ) : null}
      </div>
    </div>
  );
};

export default AdminPanel;
