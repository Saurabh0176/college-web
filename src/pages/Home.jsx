import React from "react";
import {
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  Card,
  CardContent,
  CardMedia,
  Box,
} from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import EngineeringIcon from "@mui/icons-material/Engineering";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";
import PublicIcon from "@mui/icons-material/Public";
import CourseCard from "../components/CourseCard";

// ====== COURSES DATA ======
const courses = [
  {
    id: 1,
    title: "Computer Science",
    description:
      "Learn programming, algorithms, data structures, and software engineering.",
    image:
      "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/Industry-Expert-Guest-lecture-on-Machine-Learning-using-Python.-by-Mr.-Onkar-Mane-ML-Engineer-at-P99Soft-Pvt-Ltd-Pune.jpg",
  },
  {
    id: 2,
    title: "Civil Engineering",
    description:
      "Explore the design, construction, and maintenance of infrastructure including buildings, roads, and bridges.",
    image:
      "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/civil2-scaled.jpg",
  },
  {
    id: 3,
    title: "Mechanical Engineering",
    description:
      "Study mechanics, thermodynamics, and design of mechanical systems.",
    image:
      "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/Industry-Visit-to-Kasturi-Foundry.jpg",
  },
  {
    id: 4,
    title: "Electronics & Communication",
    description:
      "Focus on communication systems, microprocessors, and circuits.",
    image:
      "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/3-1-1-1-scaled.jpg",
  },
];

const Home = () => {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
<Box
  sx={{
    position: "relative",
    width: "100%",
    minHeight: "90vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    color: "#fff",
  }}
>
  {/* ==== Background Image (Blurred) ==== */}
  <Box
    sx={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundImage:
        "url('https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/t1538554792_OJmiiK8OlI-1.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      filter: "blur(6px)", // 👈 makes the background image blurred
      transform: "scale(1.1)", // avoid cropping after blur
      zIndex: 1,
    }}
  />

  {/* ==== Dark Overlay for Contrast ==== */}
  <Box
    sx={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      bgcolor: "rgba(0, 0, 0, 0.5)", // dark overlay for better text visibility
      zIndex: 2,
    }}
  />

  {/* ==== Content Section ==== */}
  <Container
    maxWidth="xl"
    sx={{
      position: "relative",
      zIndex: 3,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 5,
      py: 10,
      px: { xs: 2, md: 10 },
    }}
  >
    {/* Left Text Content */}
    <Box sx={{ flex: 1, minWidth: 320 }}>
      <Typography
        variant="h3"
        fontWeight="bold"
        gutterBottom
        sx={{ color: "white", textShadow: "2px 1px 4px rgba(0,0,0,0.7)" }}
      >
        Welcome to{" "}
        <Typography
          component="span"
          color="primary"
          fontWeight="bold"
          variant="h3"
        >
          D. Y. Patil College
        </Typography>{" "}
        of Engineering and Technology, Kolhapur
      </Typography>

      <Typography
        variant="h6"
        sx={{ color: "rgba(255,255,255,0.85)" }}
        paragraph
      >
        Empowering students for a better tomorrow through excellence in
        education and innovation.
      </Typography>

      <Button
        variant="contained"
        color="primary"
        size="large"
        sx={{
          mt: 3,
          px: 5,
          py: 1.5,
          borderRadius: 3,
          fontWeight: "bold",
          textTransform: "none",
          boxShadow: 4,
        }}
        onClick={() =>
          window.scrollTo({ top: 800, behavior: "smooth" })
        }
      >
        Explore Courses
      </Button>
    </Box>
  </Container>
</Box>


      {/* ===== WHY CHOOSE US SECTION ===== */}
      <Box sx={{ backgroundColor: "#f9f9f9", py: 10 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            fontWeight="bold"
            align="center"
            gutterBottom
          >
            Why Choose Us
          </Typography>
          <Typography
            align="center"
            color="text.secondary"
            sx={{ mb: 6, maxWidth: 700, mx: "auto" }}
          >
            Our college provides the perfect blend of academic excellence,
            hands-on experience, and holistic growth opportunities.
          </Typography>

          <Grid container spacing={5} justifyContent="center">
            {[
              {
                icon: <SchoolIcon color="primary" sx={{ fontSize: 50 }} />,
                title: "Quality Education",
                desc: "Programs designed by experienced faculty to ensure industry readiness.",
              },
              {
                icon: <EngineeringIcon color="primary" sx={{ fontSize: 50 }} />,
                title: "Modern Labs",
                desc: "Hands-on training with state-of-the-art labs and facilities.",
              },
              {
                icon: <EmojiObjectsIcon color="primary" sx={{ fontSize: 50 }} />,
                title: "Innovation Hub",
                desc: "Encouraging creativity, entrepreneurship, and innovation.",
              },
              {
                icon: <PublicIcon color="primary" sx={{ fontSize: 50 }} />,
                title: "Global Exposure",
                desc: "Collaborations with international universities and tech organizations.",
              },
            ].map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Paper
                  elevation={4}
                  sx={{
                    p: 4,
                    borderRadius: 4,
                    textAlign: "center",
                    height: "100%",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: 6,
                    },
                  }}
                >
                  {item.icon}
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    mt={2}
                    mb={1}
                  >
                    {item.title}
                  </Typography>
                  <Typography color="text.secondary" fontSize={15}>
                    {item.desc}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===== COURSES SECTION ===== */}
<Container sx={{ py: 10 }}>
  <Typography
    variant="h4"
    align="center"
    fontWeight="bold"
    gutterBottom
  >
    Our Courses
  </Typography>

  <Typography
    align="center"
    color="text.secondary"
    sx={{ mb: 6, maxWidth: 700, mx: "auto" }}
  >
    Explore diverse engineering disciplines designed to shape future-ready professionals.
  </Typography>

  <Grid 
    container 
    spacing={6} // space between cards
    justifyContent="center"
  >
    {courses.map((course) => (
      <Grid 
        item 
        xs={12}  // full width on mobile
        sm={6}   // 2 cards per row on tablets and larger
        md={6} 
        key={course.id}
        display="flex"
        justifyContent="center"
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 400, // ensures all cards are same width
            display: "flex",
            justifyContent: "center",
          }}
        >
          <CourseCard course={course} />
        </Box>
      </Grid>
    ))}
  </Grid>
</Container>

      {/* ===== CAMPUS LIFE SECTION ===== */}
      <Box sx={{ backgroundColor: "#f9f9f9", py: 10 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            fontWeight="bold"
            align="center"
            gutterBottom
          >
            Campus Life
          </Typography>
          <Typography
            align="center"
            color="text.secondary"
            sx={{ mb: 6, maxWidth: 700, mx: "auto" }}
          >
            Experience a vibrant campus with cultural fests, sports events, and
            interactive clubs.
          </Typography>

          <Grid container spacing={5} justifyContent="center">
            {[
              {
                img: "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/2-scaled.jpg",
                title: "Annual TechFest",
              },
              {
                img: "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/Sports-scaled.jpg",
                title: "Sports & Fitness",
              },
              {
                img: "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/Cultural-scaled.jpg",
                title: "Cultural Events",
              },
            ].map((life, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  sx={{
                    borderRadius: 4,
                    boxShadow: 4,
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                      transform: "scale(1.03)",
                      boxShadow: 6,
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="220"
                    image={life.img}
                    alt={life.title}
                  />
                  <CardContent>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      align="center"
                    >
                      {life.title}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default Home;
