import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  LinearProgress,
  Button,
  Chip,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import axios from "axios";

const Dashboard = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const response = await axios.get("/api/enrollments/my-courses");
      setEnrollments(response.data);
    } catch (error) {
      console.error("Error fetching enrollments:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <Typography>Loading dashboard...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Typography variant="h3" component="h1" gutterBottom>
        Welcome back, {user?.name}!
      </Typography>

      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Enrolled Courses
              </Typography>
              <Typography variant="h4">{enrollments.length}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Completed Courses
              </Typography>
              <Typography variant="h4">
                {enrollments.filter((e) => e.status === "completed").length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                In Progress
              </Typography>
              <Typography variant="h4">
                {enrollments.filter((e) => e.status === "active").length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Average Progress
              </Typography>
              <Typography variant="h4">
                {enrollments.length > 0
                  ? Math.round(
                      enrollments.reduce((sum, e) => sum + e.progress, 0) /
                        enrollments.length
                    )
                  : 0}
                %
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* My Courses */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          My Courses
        </Typography>

        {enrollments.length === 0 ? (
          <Card>
            <CardContent sx={{ textAlign: "center", py: 4 }}>
              <Typography variant="h6" gutterBottom>
                No courses enrolled yet
              </Typography>
              <Typography color="textSecondary" gutterBottom>
                Start your learning journey by enrolling in a course
              </Typography>
              <Button
                variant="contained"
                component={Link}
                to="/courses"
                sx={{ mt: 2 }}
              >
                Browse Courses
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {enrollments.map((enrollment) => (
              <Grid item xs={12} md={6} key={enrollment._id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {enrollment.course?.title}
                    </Typography>
                    <Typography color="textSecondary" gutterBottom>
                      Instructor: {enrollment.course?.instructor?.name}
                    </Typography>

                    <Box sx={{ mt: 2, mb: 2 }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          mb: 1,
                        }}
                      >
                        <Typography variant="body2">Progress</Typography>
                        <Typography variant="body2">
                          {Math.round(enrollment.progress)}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={enrollment.progress}
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Chip
                        label={enrollment.status}
                        color={
                          enrollment.status === "completed"
                            ? "success"
                            : "primary"
                        }
                        size="small"
                      />
                      <Button
                        component={Link}
                        to={`/courses/${enrollment.course?._id}`}
                        variant="outlined"
                        size="small"
                      >
                        Continue Learning
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Container>
  );
};

export default Dashboard;
