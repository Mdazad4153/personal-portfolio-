import { PortfolioData } from '../types.ts';

export const initialData: PortfolioData = {
  home: {
    name: "MD Azad Ansari",
    title: "Computer Science Student",
    subtitle: "Turning code into experience.",
    resumeUrl: "/resume.pdf"
  },
  about: {
    imageUrl: "https://picsum.photos/id/237/200/200",
    description: "I'm a passionate Computer Science student from Government Polytechnic Chapra (Bihar), exploring software, design, and digital innovation. I love building real projects that solve problems and bring creativity into code.",
    info: [
      { id: '1', icon: 'course', title: 'Course', text: 'Diploma in Computer Science & Engineering (2024-2026)' },
      { id: '2', icon: 'college', title: 'College', text: 'Government Polytechnic, Chapra' },
      { id: '3', icon: 'email', title: 'Email', text: 'mdazad.netlify@gmail.com' },
      { id: '4', icon: 'portfolio', title: 'Portfolio', text: 'mdazad.netlify.app' },
      { id: '5', icon: 'github', title: 'GitHub', text: '@Mdazad4153' },
      { id: '6', icon: 'linkedin', title: 'LinkedIn', text: 'MD Azad Ansari' }
    ]
  },
  skills: [
    {
      id: '1', name: 'Programming', skills: [
        { id: 's1', name: 'C' },
        { id: 's2', name: 'C++' },
        { id: 's3', name: 'Python', isLearning: true },
        { id: 's4', name: 'JavaScript', isLearning: true }
      ]
    },
    {
      id: '2', name: 'Web Development', skills: [
        { id: 's5', name: 'HTML' },
        { id: 's6', name: 'CSS' },
        { id: 's7', name: 'Tailwind CSS' },
        { id: 's8', name: 'Bootstrap' },
        { id: 's9', name: 'React', isLearning: true }
      ]
    },
    {
      id: '3', name: 'Database & Tools', skills: [
        { id: 's10', name: 'MySQL' },
        { id: 's11', name: 'Firebase', isLearning: true },
        { id: 's12', name: 'VS Code' },
        { id: 's13', name: 'Git & GitHub' },
        { id: 's14', name: 'Figma' },
        { id: 's15', name: 'Canva' },
      ]
    },
    {
      id: '4', name: 'Soft Skills', skills: [
        { id: 's16', name: 'Teamwork' },
        { id: 's17', name: 'Communication' },
        { id: 's18', name: 'Problem-Solving' }
      ]
    }
  ],
  projects: [
    {
      id: '1',
      title: 'Student Result Portal',
      description: 'A web application to manage and display student examination results in a secure and organized manner.',
      imageUrl: 'https://picsum.photos/seed/project1/400/300',
      tags: ['Web', 'Educational', 'Utility'],
      demoUrl: '#',
      repoUrl: '#',
      isFeatured: true
    },
    {
      id: '2',
      title: 'AI Image Generator',
      description: 'A tool that leverages AI APIs to generate unique images from textual descriptions. Explore the power of generative AI.',
      imageUrl: 'https://picsum.photos/seed/project2/400/300',
      tags: ['AI', 'Tool', 'Web'],
      demoUrl: '#',
      repoUrl: '#'
    },
    {
      id: '3',
      title: 'Image Background Remover',
      description: 'A simple yet powerful utility to automatically remove the background from images using a third-party API.',
      imageUrl: 'https://picsum.photos/seed/project3/400/300',
      tags: ['Tool', 'API', 'Web'],
      demoUrl: '#',
      repoUrl: '#'
    },
    {
      id: '4',
      title: 'Live Markdown Editor',
      description: 'A real-time in-browser Markdown editor with a live preview pane. Write and see your formatted text instantly.',
      imageUrl: 'https://picsum.photos/seed/project4/400/300',
      tags: ['Tool', 'Web', 'Utility'],
      demoUrl: '#',
      repoUrl: '#'
    }
  ],
  timeline: [
    {
      id: '1',
      year: '2022',
      title: 'Embarking on the Journey',
      description: 'Enrolled in the Diploma in Computer Science & Engineering program, laying the foundational stone of my tech career.',
      icon: 'graduation-cap'
    },
    {
      id: '2',
      year: '2023',
      title: 'Diving into Code',
      description: 'Began my coding journey, mastering the fundamentals of C, C++, and Python, and building a strong logical foundation.',
      icon: 'code'
    }
  ],
  contact: {
    email: 'mdazad.netlify@gmail.com',
    socials: [
      {id: 'soc1', name: 'GitHub', url: '#', icon: 'github'},
      {id: 'soc2', name: 'LinkedIn', url: '#', icon: 'linkedin'},
      {id: 'soc3', name: 'Instagram', url: '#', icon: 'instagram'},
      {id: 'soc4', name: 'Facebook', url: '#', icon: 'facebook'},
      {id: 'soc5', name: 'X', url: '#', icon: 'x'},
    ]
  }
};