
import { Project, ProjectCategory } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modern E-Commerce with Stripe',
    description: 'A full-featured e-commerce platform built with React and Node.js. Includes cart functionality, payment gateway, and admin panel.',
    price: 49.99,
    category: ProjectCategory.FULLSTACK,
    techStack: ['React', 'Tailwind', 'Node.js', 'Stripe'],
    imageUrl: 'https://picsum.photos/seed/ecom/800/600',
    features: ['Dynamic Cart', 'Stripe Integration', 'Responsive Design', 'JWT Auth'],
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'AI Image Generator SaaS',
    description: 'A sleek SaaS platform that uses Gemini API to generate stunning images from text prompts. Perfect for modern portfolios.',
    price: 35.00,
    category: ProjectCategory.AI_ML,
    techStack: ['React', 'Gemini API', 'Firebase', 'Tailwind'],
    imageUrl: 'https://picsum.photos/seed/ai/800/600',
    features: ['Real-time Generation', 'Image History', 'Cloud Storage', 'Theme Support'],
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Personal Portfolio Masterclass',
    description: 'High-performance portfolio template for developers with blog integration and contact form automation.',
    price: 19.99,
    category: ProjectCategory.FRONTEND,
    techStack: ['Next.js', 'Framer Motion', 'Resend API'],
    imageUrl: 'https://picsum.photos/seed/portfolio/800/600',
    features: ['SEO Optimized', 'Glassmorphism UI', 'MDX Blog', 'Contact Form'],
    createdAt: new Date().toISOString()
  }
];

export const ADMIN_CREDENTIALS = {
  email: 'sasi@123',
  password: 'sasi@123'
};

export const STUDENT_CREDENTIALS = {
  email: 'student@projecthub.com',
  password: 'student'
};
