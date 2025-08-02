import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { SignedIn, SignedOut } from '@clerk/clerk-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { FaPhone, FaEnvelope, FaGlobe, FaMapMarkerAlt } from 'react-icons/fa';

const Home = () => {
  const [resumeData, setResumeData] = useState({
    name: '',
    jobTitle: '',
    phone: '',
    email: '',
    website: '',
    location: '',
    profilePicture: '',
    education: '',
    expertise: '',
    languages: '',
    summary: '',
    experience: '',
    references: '',
  });

  const [resumeBgColor, setResumeBgColor] = useState('#ffffff');
  const [fontFamily, setFontFamily] = useState('Poppins');
  const [fontSize, setFontSize] = useState('16px');
  const [fontWeight, setFontWeight] = useState('normal');
  const [fontColor, setFontColor] = useState('#000000');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setResumeData({ ...resumeData, [name]: value });
  };

  const handleRichTextChange = (value, field) => {
    setResumeData({ ...resumeData, [field]: value });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setResumeData({ ...resumeData, profilePicture: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveAsPDF = () => {
    const input = document.getElementById('generated-resume');
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF();
      pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
      pdf.save('resume.pdf');
    });
  };

  const handleSaveAsImage = () => {
    const input = document.getElementById('generated-resume');
    html2canvas(input).then((canvas) => {
      const link = document.createElement('a');
      link.download = 'resume.png';
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <SignedIn>
        <div className="w-full max-w-6xl bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-6 text-center text-black">Build Your Resume</h2>
          <form>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Profile Picture</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={resumeData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Job Title</label>
              <input
                type="text"
                name="jobTitle"
                value={resumeData.jobTitle}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Phone</label>
              <input
                type="text"
                name="phone"
                value={resumeData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={resumeData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Website</label>
              <input
                type="text"
                name="website"
                value={resumeData.website}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Location</label>
              <input
                type="text"
                name="location"
                value={resumeData.location}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Education</label>
              <ReactQuill
                value={resumeData.education}
                onChange={(value) => handleRichTextChange(value, 'education')}
                className="bg-white rounded-lg"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Expertise</label>
              <ReactQuill
                value={resumeData.expertise}
                onChange={(value) => handleRichTextChange(value, 'expertise')}
                className="bg-white rounded-lg"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Languages</label>
              <ReactQuill
                value={resumeData.languages}
                onChange={(value) => handleRichTextChange(value, 'languages')}
                className="bg-white rounded-lg"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Profile Summary</label>
              <ReactQuill
                value={resumeData.summary}
                onChange={(value) => handleRichTextChange(value, 'summary')}
                className="bg-white rounded-lg"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Work Experience</label>
              <ReactQuill
                value={resumeData.experience}
                onChange={(value) => handleRichTextChange(value, 'experience')}
                className="bg-white rounded-lg"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">References</label>
              <ReactQuill
                value={resumeData.references}
                onChange={(value) => handleRichTextChange(value, 'references')}
                className="bg-white rounded-lg"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Resume Background Color</label>
              <input
                type="color"
                value={resumeBgColor}
                onChange={(e) => setResumeBgColor(e.target.value)}
                className="w-16 h-10"
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Font Family</label>
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Poppins">Poppins</option>
                <option value="Montserrat">Montserrat</option>
                <option value="Roboto">Roboto</option>
                <option value="Arial">Arial</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Font Size</label>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="12px">12px</option>
                <option value="14px">14px</option>
                <option value="16px">16px</option>
                <option value="18px">18px</option>
                <option value="20px">20px</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Font Weight</label>
              <select
                value={fontWeight}
                onChange={(e) => setFontWeight(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Font Color</label>
              <input
                type="color"
                value={fontColor}
                onChange={(e) => setFontColor(e.target.value)}
                className="w-16 h-10"
              />
            </div>
          </form>

          <div className="mt-8">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Resume Preview</h3>
            <div
              id="generated-resume"
              className="flex flex-col md:flex-row rounded-lg shadow-lg overflow-hidden"
              style={{
                backgroundColor: resumeBgColor,
                fontFamily: fontFamily,
                fontSize: fontSize,
                fontWeight: fontWeight,
                color: fontColor,
              }}
            >
              <div className="w-full md:w-1/3 p-6 bg-gray-50">
                {resumeData.profilePicture && (
                  <img
                    src={resumeData.profilePicture}
                    alt="Profile"
                    className="w-32 h-32 rounded-full mx-auto mb-6"
                  />
                )}

                <div className="mb-6">
                  <h2 className="text-lg font-bold mb-4">Contact</h2>
                  <div className="space-y-2">
                    <p className="flex items-center">
                      <FaPhone className="mr-2" /> {resumeData.phone}
                    </p>
                    <p className="flex items-center">
                      <FaEnvelope className="mr-2" /> {resumeData.email}
                    </p>
                    <p className="flex items-center">
                      <FaGlobe className="mr-2" /> {resumeData.website}
                    </p>
                    <p className="flex items-center">
                      <FaMapMarkerAlt className="mr-2" /> {resumeData.location}
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-bold mb-4">Education</h2>
                  <div dangerouslySetInnerHTML={{ __html: resumeData.education }} />
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-bold mb-4">Expertise</h2>
                  <div dangerouslySetInnerHTML={{ __html: resumeData.expertise }} />
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-bold mb-4">Languages</h2>
                  <div dangerouslySetInnerHTML={{ __html: resumeData.languages }} />
                </div>
              </div>

              <div className="w-full md:w-2/3 p-6">
                <div className="mb-6">
                  <h1 className="text-3xl font-bold">{resumeData.name}</h1>
                  <p className="text-gray-600">{resumeData.jobTitle}</p>
                </div>

                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-4">Profile Summary</h2>
                  <div dangerouslySetInnerHTML={{ __html: resumeData.summary }} />
                </div>

                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-4">Work Experience</h2>
                  <div dangerouslySetInnerHTML={{ __html: resumeData.experience }} />
                </div>

                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-4">References</h2>
                  <div dangerouslySetInnerHTML={{ __html: resumeData.references }} />
                </div>
              </div>
            </div>
            <div className="mt-4 flex space-x-4">
              <button
                onClick={handleSaveAsPDF}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300"
              >
                Save as PDF
              </button>
              <button
                onClick={handleSaveAsImage}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300"
              >
                Save as Image
              </button>
            </div>
          </div>
        </div>
      </SignedIn>
      <SignedOut>
        <p className="text-gray-700">Please sign in to build your resume.</p>
      </SignedOut>
    </div>
  );
};

export default Home;
