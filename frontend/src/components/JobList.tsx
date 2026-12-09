
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
  CircularProgress,
  Alert,
} from "@mui/material";

import { getJobs } from "../services/jobService";
import type { Job } from "../types/Job";

function JobList() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await getJobs();
        setJobs(data);
      } catch {
        setError("Unable to load jobs.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Box sx={{ py: 5 }}>
      <Typography
        variant="h4"
        fontWeight={700}
        sx={{ mb: 3 }}
      >
        Available Jobs
      </Typography>

      {jobs.length === 0 && (
        <Typography>No jobs available.</Typography>
      )}

      <Stack spacing={3}>
        {jobs.map((job) => (
          <Card key={job.id} variant="outlined">
            <CardContent>
              <Typography variant="h6" fontWeight={700}>
                {job.title}
              </Typography>

              <Typography color="text.secondary">
                {job.company} | {job.location}
              </Typography>

              <Typography sx={{ my: 2 }}>
                {job.description}
              </Typography>

              <Stack direction="row" spacing={1}>
                <Chip label={job.employmentType} />

                <Chip
                  color="primary"
                  label={`$${job.salaryMin.toLocaleString()} - $${job.salaryMax.toLocaleString()}`}
                />
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}

export default JobList;

