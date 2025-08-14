export interface Course {
  id: number;
  title: string;
  description: string;
  image: string;
  duration: string;
  level: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: "Advanced React Development",
    description: "Master modern React patterns, hooks, and state management with real-world projects and expert guidance.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    duration: "8 weeks",
    level: "Advanced"
  },
  {
    id: 2,
    title: "Machine Learning Fundamentals",
    description: "Learn the basics of ML algorithms and data science with hands-on Python programming experience.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    duration: "12 weeks",
    level: "Beginner"
  },
  {
    id: 3,
    title: "Cloud Architecture",
    description: "Design scalable applications on AWS and Azure with microservices and containerization strategies.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    duration: "10 weeks",
    level: "Intermediate"
  },
  {
    id: 4,
    title: "Data Science with Python",
    description: "Analyze data and build predictive models using pandas, scikit-learn, and advanced statistical methods.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    duration: "14 weeks",
    level: "Intermediate"
  },
  {
    id: 5,
    title: "Full-Stack Web Development",
    description: "Build complete web applications using modern frameworks and best development practices.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    duration: "16 weeks",
    level: "Beginner"
  },
  {
    id: 6,
    title: "DevOps Engineering",
    description: "Master CI/CD pipelines, containerization, and infrastructure automation with industry tools.",
    image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    duration: "12 weeks",
    level: "Advanced"
  }
];
