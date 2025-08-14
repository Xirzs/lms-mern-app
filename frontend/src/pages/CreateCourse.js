import React, { useState } from "react";
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CreateCourse = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    level: "beginner",
    price: 0,
    thumbnail: "",
  });
  const [lessons, setLessons] = useState([
    { title: "", content: "", videoUrl: "", duration: 0, order: 1 },
  ]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLessonChange = (index, field, value) => {
    const updatedLessons = [...lessons];
    updatedLessons[index][field] = value;
    setLessons(updatedLessons);
  };

  const addLesson = () => {
    setLessons([
      ...lessons,
      {
        title: "",
        content: "",
        videoUrl: "",
        duration: 0,
        order: lessons.length + 1,
      },
    ]);
  };

  const removeLesson = (index) => {
    if (lessons.length > 1) {
      const updatedLessons = lessons.filter((_, i) => i !== index);
      setLessons(updatedLessons);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const courseData = {
        ...formData,
        lessons: lessons.filter((lesson) => lesson.title && lesson.content),
      };

      const response = await axios.post("/api/courses", courseData);
      setSuccess("Course created successfully!");
      setTimeout(() => {
        navigate(`/courses/${response.data._id}`);
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create course");
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    "Programming",
    "Design",
    "Business",
    "Marketing",
    "Data Science",
  ];

  return (
    <Container component="main" maxWidth="md">
      <Paper elevation={3} sx={{ padding: 4, mt: 4 }}>
        <Typography component="h1" variant="h4" align="center" gutterBottom>
          Create New Course
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                id="title"
                label="Course Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                multiline
                rows={4}
                id="description"
                label="Course Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Category</InputLabel>
                <Select
                  name="category"
                  value={formData.category}
                  label="Category"
                  onChange={handleChange}
                >
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Level</InputLabel>
                <Select
                  name="level"
                  value={formData.level}
                  label="Level"
                  onChange={handleChange}
                >
                  <MenuItem value="beginner">Beginner</MenuItem>
                  <MenuItem value="intermediate">Intermediate</MenuItem>
                  <MenuItem value="advanced">Advanced</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                id="price"
                label="Price (0 for free)"
                name="price"
                value={formData.price}
                onChange={handleChange}
                inputProps={{ min: 0 }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="thumbnail"
                label="Thumbnail URL (optional)"
                name="thumbnail"
                value={formData.thumbnail}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
            Course Lessons
          </Typography>

          {lessons.map((lesson, index) => (
            <Paper key={index} sx={{ p: 2, mb: 2, bgcolor: "grey.50" }}>
              <Typography variant="subtitle1" gutterBottom>
                Lesson {index + 1}
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Lesson Title"
                    value={lesson.title}
                    onChange={(e) =>
                      handleLessonChange(index, "title", e.target.value)
                    }
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Lesson Content"
                    value={lesson.content}
                    onChange={(e) =>
                      handleLessonChange(index, "content", e.target.value)
                    }
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Video URL (optional)"
                    value={lesson.videoUrl}
                    onChange={(e) =>
                      handleLessonChange(index, "videoUrl", e.target.value)
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Duration (minutes)"
                    value={lesson.duration}
                    onChange={(e) =>
                      handleLessonChange(
                        index,
                        "duration",
                        parseInt(e.target.value) || 0
                      )
                    }
                    inputProps={{ min: 0 }}
                  />
                </Grid>
              </Grid>
              {lessons.length > 1 && (
                <Button
                  color="error"
                  onClick={() => removeLesson(index)}
                  sx={{ mt: 1 }}
                >
                  Remove Lesson
                </Button>
              )}
            </Paper>
          ))}

          <Button variant="outlined" onClick={addLesson} sx={{ mb: 3 }}>
            Add Another Lesson
          </Button>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
            disabled={loading}
          >
            {loading ? "Creating Course..." : "Create Course"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default CreateCourse;
