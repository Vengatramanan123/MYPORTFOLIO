import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Vengat_Portfolio';

  resume = {
    name: 'Vengatramanan S',
    contact: {
      email: 'Vengatramanan81@gmail.com',
      phone: '9025394068',
      address: 'No. 13/14, Sathya Nagar, 1st Street, Ekkatuthangal, Chennai - 600032'
    },
    intro: 'I am an experienced Software Developer with expertise in building and maintaining high-performance web applications and had strong foundation in ASP.NET MVC, extensive experience in Angular, C#, and MySQL database management.',   
    about: 'I am an experienced Software Developer with expertise in building and maintaining high-performance web applications. My strong foundation in ASP.NET MVC, coupled with extensive experience in Angular, C#, and MySQL database management. I have a deep understanding of Functions and database design and optimization.',
    skills: {
      techStack: ['ASP .NET Core MVC','C#', 'Angular', 'MySQL', 'TypeScript', 'IIS and Debugging', 'Oracle', 'OOPs & Design Pattern','Version Control'],
      tools: ['Visual Studio', 'VS Code', 'MySQL','SQL Server','Oracle','Git','GitHub','Postman'],
      languages: ['English (Fluent)', 'Tamil (Fluent)', 'Telugu (Beginner)', 'Malayalam (Understandable)']
    },
    certifications: [
      'Responsive Web Design and JavaScript Algorithms and Data Structures (FreeCodeCamp)',
      '.NET Core MVC - The Complete Guide 2024 [E-commerce] [.NET8] (Udemy)'
    ],
    education: {
      degree: 'Bachelor Of Engineering - Computer Science and Engineering',
      institution: 'Kings College Of Engineering',
      period: 'Aug 2019 - Jun 2023',
      cgpa: '7.9'
    },
    links: {
      linkedin: 'www.linkedin.com/in/vengat-ramanan-5989b1192/',
      github: 'www.github.com/Vengatramanan123'
    },
    experience: [
      {
        title: 'Software Developer',
        company: 'Cameo Corporate Service Limited',
        period: 'Jul 2025 - Present',
        responsibilities: [
          'Collaborated with cross-functional teams to identify, troubleshoot, and resolve software bugs and issues during the development lifecycle.',
          'Ensured timely completion of assigned tasks, contributing to the successful and on-schedule delivery of multiple projects.',
          'Maintained high standards of code quality and performance, reinforcing client trust and supporting long-term partnerships.',
          'Applied strong understanding of programming logic and problem-solving skills to develop efficient, reliable, and scalable software solutions.'
        ]
      },
      {
        title: 'Full Stack Developer',
        company: 'Vcidex Solutions Private Limited',
        period: 'Aug 2023 - Aug 2025',
        responsibilities: [
          'Played an important role in coordinating with teams, effectively solving bugs and issues during development.',
          'Consistently completed tasks on time, which was key to finishing both projects successfully.',
          'This timely delivery helped maintain client trust and secure future opportunities.',
          'Understanding of logical concepts in programming, effectively applying them to various projects.'
        ]
      }
    ],
    projects: [
      {
        name: 'CREST',
        period: '07/2025 - Present',
        description: 'Worked and maintained the Inward Module, responsible for managing incoming share-related requests and data entries. Contributed to the Reports Module, generating analytical and summary reports for investors and shareholders. Ensured data accuracy, performance optimization, and user-friendly interface design within the assigned modules.'
      },
      {
        name: 'Boba Tea',
        period: '01/2024 - 06/2024',
        description: 'Developed and integrated key modules (Sales, Purchase, and Inventory) for the Bobatea project, utilizing Angular for the frontend and C# for the backend. These modules enabled efficient order management, purchasing, and inventory tracking, providing a comprehensive solution for managing the entire order lifecycle.'
      },
      {
        name: 'ERP (Asset Module)',
        period: '12/2024 - 07/2025',
        description: 'Implemented and managed the Asset Module in an ERP system to track, maintain, and optimize fixed assets. Designed workflows for asset registration, depreciation calculations, asset transfers, and disposal, ensuring accurate financial reporting and compliance. Integrated asset management with procurement and accounting modules for seamless operations.'
      }
    ]
  };
}
