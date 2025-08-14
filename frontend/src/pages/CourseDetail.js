import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  Chip,
  Rating,
  Alert,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import { useParams } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import axios from "axios";

const CourseDetail = () => {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const response = await axios.get(`/api/courses/${id}`);
      setCourse(response.data);
    } catch (error) {
      console.error("Error fetching course:", error);
      setMessage("Error loading course");
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      setMessage("Please login to enroll in courses");
      return;
    }

    setEnrolling(true);
    try {
      await axios.post(`/api/enrollments/${id}`);
      setMessage("Successfully enrolled in course!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Enrollment failed");
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <Typography>Loading course...</Typography>
      </Container>
    );
  }

  if (!course) {
    return (
      <Container>
        <Typography>Course not found</Typography>
      </Container>
    );
  }

  const isEnrolled = course.enrolledStudents?.includes(user?._id);

  return (
    <Container maxWidth="lg">
      {message && (
        <Alert
          severity={message.includes("Success") ? "success" : "error"}
          sx={{ mb: 2 }}
          onClose={() => setMessage("")}
        >
          {message}
        </Alert>
      )}

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Typography variant="h3" component="h1" gutterBottom>
            {course.title}
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Chip label={course.category} color="primary" sx={{ mr: 1 }} />
            <Chip label={course.level} variant="outlined" sx={{ mr: 1 }} />
            <Box sx={{ display: "inline-flex", alignItems: "center", ml: 2 }}>
              <Rating value={course.rating} readOnly size="small" />
              <Typography variant="body2" sx={{ ml: 1 }}>
                ({course.reviews?.length || 0} reviews)
              </Typography>
            </Box>
          </Box>

          <Typography variant="body1" paragraph>
            {course.description}
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
            Course Content
          </Typography>
          <Card>
            <CardContent>
              <List>
                {course.lessons?.map((lesson, index) => (
                  <React.Fragment key={lesson._id}>
                    <ListItem>
                      <ListItemText
                        primary={`${index + 1}. ${lesson.title}`}
                        secondary={`Duration: ${lesson.duration} minutes`}
                      />
                    </ListItem>
                    {index < course.lessons.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>

          {course.reviews && course.reviews.length > 0 && (
            <>
              <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
                Reviews
              </Typography>
              {course.reviews.map((review) => (
                <Card key={review._id} sx={{ mb: 2 }}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                      <Typography variant="subtitle1" sx={{ mr: 2 }}>
                        {review.user?.name}
                      </Typography>
                      <Rating value={review.rating} readOnly size="small" />
                    </Box>
                    <Typography variant="body2">{review.comment}</Typography>
                  </CardContent>
                </Card>
              ))}
            </>
          )}
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ position: "sticky", top: 20 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Course Information
              </Typography>

              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Instructor
                </Typography>
                <Typography variant="body1">
                  {course.instructor?.name}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Students Enrolled
                </Typography>
                <Typography variant="body1">
                  {course.enrolledStudents?.length || 0}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Lessons
                </Typography>
                <Typography variant="body1">
                  {course.lessons?.length || 0}
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  Price
                </Typography>
                <Typography variant="h6" color="primary">
                  {course.price === 0 ? "Free" : `$${course.price}`}
                </Typography>
              </Box>

              {isAuthenticated ? (
                isEnrolled ? (
                  <Button
                    variant="contained"
                    fullWidth
                    disabled
                    color="success"
                  >
                    Already Enrolled
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={handleEnroll}
                    disabled={enrolling}
                  >
                    {enrolling ? "Enrolling..." : "Enroll Now"}
                  </Button>
                )
              ) : (
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => setMessage("Please login to enroll")}
                >
                  Login to Enroll
                </Button>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CourseDetail;
