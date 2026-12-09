
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Button,
  Box,
  Stack,
  Chip,
} from "@mui/material";

import JobList from "./components/JobList";
import WorkOutlineIcon from "@mui/icons-material/Work";

function App() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <WorkOutlineIcon sx={{ mr: 2 }} />

          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontWeight: 700 }}
          >
            HireFlow
          </Typography>

          <Button color="inherit">Jobs</Button>
          <Button color="inherit">Login</Button>
          <Button color="inherit">Register</Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md">
        <Box sx={{ textAlign: "center", py: 12 }}>
          <Chip
            label="Modern Recruitment Platform"
            color="primary"
            sx={{ mb: 3 }}
          />

          <Typography
            variant="h2"
            sx={{ fontWeight: 700, mb: 2 }}
          >
            Find the right talent.
            Build the right team.
          </Typography>

          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ mb: 4 }}
          >
            HireFlow simplifies recruitment, connects
            employers with candidates and streamlines
            the hiring process.
          </Typography>

          <Stack
            direction="row"
            spacing={2}
            justifyContent="center"
          >
            <Button variant="contained" size="large">
              Explore Jobs
            </Button>

            <Button variant="outlined" size="large">
              For Employers
            </Button>
          </Stack>
        </Box>
        <JobList />
      </Container>
    </>
  );
}

export default App;
