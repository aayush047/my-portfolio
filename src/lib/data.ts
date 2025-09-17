import {
  Code,
  Database,
  Server,
  MonitorSmartphone,
  Book,
  Bot,
  MessageSquare,
  Star,
  User,
} from "lucide-react";
import {
  ReactIcon,
  NodeJsIcon,
  ExpressIcon,
  MongoDbIcon,
} from "@/components/icons";

export const aayushData = {
  name: "Aayush Patidar",
  title: "MERN Stack Developer",
  about:
    "I'm Aayush Patidar, a passionate and dedicated MERN stack developer with a knack for building modern, robust, and scalable web applications. My journey into web development started with a curiosity for how things work, and it has evolved into a career where I can combine my problem-solving skills with my passion for technology to create meaningful digital experiences. I thrive in collaborative environments and am always eager to learn and adapt to new challenges.",
  skills: [
    { name: "React", icon: ReactIcon },
    { name: "Node.js", icon: NodeJsIcon },
    { name: "Express.js", icon: ExpressIcon },
    { name: "MongoDB", icon: MongoDbIcon },
    { name: "JavaScript", icon: Code },
    { name: "TypeScript", icon: Code },
    { name: "SQL", icon: Database },
    { name: "REST APIs", icon: Server },
    { name: "Responsive Design", icon: MonitorSmartphone },
  ],
  projects: [
    {
      id: "project-1",
      title: "E-commerce Platform",
      description:
        "A full-featured e-commerce website with product listings, a shopping cart, user authentication, and a secure checkout process. Includes an admin panel for managing products, orders, and users.",
      techStack: ["React", "Node.js", "Express.js", "MongoDB", "Stripe API"],
      githubUrl: "https://github.com/aayushpatidar/ecommerce",
      liveUrl: "#",
      image: "1",
    },
    {
      id: "project-2",
      title: "Task Management App",
      description:
        "A collaborative task management application where users can create projects, assign tasks, and track progress. Features real-time updates using WebSockets.",
      techStack: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
      githubUrl: "https://github.com/aayushpatidar/task-manager",
      liveUrl: "#",
      image: "2",
    },
    {
      id: "project-3",
      title: "Social Media Dashboard",
      description:
        "A social media dashboard that allows users to connect their social accounts and view aggregated analytics. Provides data visualization for key metrics.",
      techStack: ["React", "Node.js", "Express.js", "MongoDB", "Chart.js"],
      githubUrl: "https://github.com/aayushpatidar/social-dashboard",
      liveUrl: "#",
      image: "3",
    },
    {
      id: "project-4",
      title: "Blogging Platform",
      description:
        "A simple and clean blogging platform where users can write, edit, and publish articles. Features a rich text editor and comment functionality.",
      techStack: ["React", "Node.js", "Express.js", "MongoDB"],
      githubUrl: "https://github.com/aayushpatidar/blog-platform",
      liveUrl: "#",
      image: "4",
    },
  ],
  testimonials: [
    {
      text: "Aayush is an exceptional developer who consistently delivers high-quality work. His expertise in the MERN stack is impressive, and he's a great team player.",
      author: "Jane Doe",
      title: "Project Manager, Tech Solutions Inc.",
      icon: Star,
    },
    {
      text: "Working with Aayush was a fantastic experience. He is not only technically proficient but also has a great eye for detail and user experience. Highly recommended!",
      author: "John Smith",
      title: "Lead Engineer, Web Innovators",
      icon: MessageSquare,
    },
    {
      text: "His problem-solving skills are top-notch. Aayush was able to tackle complex challenges with a positive attitude and deliver robust solutions on time.",
      author: "Emily White",
      title: "Founder, Creative Minds",
      icon: User,
    },
  ],
  blogPosts: [
    {
      id: 'blog-1',
      title: "Mastering State Management in React",
      excerpt:
        "A deep dive into various state management libraries and techniques in React, from Context API to Redux and Zustand.",
      date: "2024-07-15",
      icon: ReactIcon,
      image: "5",
    },
    {
      id: 'blog-2',
      title: "Building a RESTful API with Node.js and Express",
      excerpt:
        "A step-by-step guide to creating a secure and scalable RESTful API for your web applications using the powerful combination of Node.js and Express.",
      date: "2024-06-28",
      icon: NodeJsIcon,
      image: "6",
    },
    {
      id: 'blog-3',
      title: "The Power of Aggregation in MongoDB",
      excerpt:
        "Unlock the full potential of your data with MongoDB's aggregation framework. Learn how to perform complex data analysis and transformations.",
      date: "2024-05-10",
      icon: MongoDbIcon,
      image: "7",
    },
  ],
};
