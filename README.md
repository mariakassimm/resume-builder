# Resume Builder

A modern, customizable resume builder built with **React**, **Tailwind CSS**, and **Clerk** for authentication.  
Users can create professional resumes with live previews, rich text editing, and export them as **PDF** or **Image**.  

---

## Features

- User authentication using **Clerk**  
- Create and edit resumes with rich text fields: Education, Expertise, Languages, Summary, Work Experience, References  
- Customize resume appearance:  
  - Background color  
  - Font family, size, weight, and color  
- Upload profile picture  
- Live resume preview  
- Export resume as **PDF** or **Image**  
- Fully responsive design  

---

## Tech Stack

- **Frontend:** React 18, React Router v7, Tailwind CSS  
- **Authentication:** Clerk  
- **Rich Text Editing:** React Quill  
- **Export:** html2canvas, jsPDF  
- **Icons:** React Icons  
- **Bundler:** Vite  

---

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/mariakassimm/resume-builder.git
cd ai-resume-builder

Create a .env.local file in the root directory and add your environment variables:
VITE_CLERK_FRONTEND_API=<your-clerk-frontend-api>

Start the development server:
npm run dev
Open http://localhost:5173 in your browser.


