import React from "react";
import {
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  Container,
} from "@mui/material";
import { School, People, Assignment, TrendingUp } from "@mui/icons-material";
import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    {
      icon: <School fontSize="large" />,
      title: "Quality Courses",
      description: "Access to high-quality courses from expert instructors",
    },
    {
      icon: <People fontSize="large" />,
      title: "Interactive Learning",
      description: "Engage with instructors and fellow students",
    },
    {
      icon: <Assignment fontSize="large" />,
      title: "Track Progress",
      description: "Monitor your learning progress and achievements",
    },
    {
      icon: <TrendingUp fontSize="large" />,
      title: "Skill Development",
      description: "Develop new skills and advance your career",
    },
  ];

  return (
    <Container maxWidth="lg">
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: "center",
          py: 8,
          background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
          borderRadius: 2,
          color: "white",
          mb: 6,
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom>
          Welcome to LMS Platform
        </Typography>
        <Typography variant="h5" component="p" gutterBottom>
          Your gateway to quality online education
        </Typography>
        <Box sx={{ mt: 4 }}>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/courses"
            sx={{ mr: 2, bgcolor: "white", color: "primary.main" }}
          >
            Browse Courses
          </Button>
          <Button
            variant="outlined"
            size="large"
            component={Link}
            to="/register"
            sx={{ color: "white", borderColor: "white" }}
          >
            Get Started
          </Button>
        </Box>
      </Box>

      {/* Features Section */}
      <Typography variant="h3" component="h2" textAlign="center" gutterBottom>
        Why Choose Our Platform?
      </Typography>
      <Grid container spacing={4} sx={{ mt: 2 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ height: "100%", textAlign: "center", p: 2 }}>
              <CardContent>
                <Box sx={{ color: "primary.main", mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h6" component="h3" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* CTA Section */}
      <Box sx={{ textAlign: "center", py: 6, mt: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          Ready to Start Learning?
        </Typography>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          Join thousands of students already learning on our platform
        </Typography>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/register"
          sx={{ mt: 2 }}
        >
          Sign Up Now
        </Button>
      </Box>
    </Container>
  );
};

export default Home;
