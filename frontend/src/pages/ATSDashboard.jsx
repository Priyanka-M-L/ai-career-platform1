import React, { useContext } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { UserContext } from '../contexts/UserContext';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
import { Briefcase, GraduationCap, CheckCircle2, FileSearch, Code, XCircle, Lightbulb } from 'lucide-react';

export default function ATSDashboard() {
  const location = useLocation();
  const { profile } = useContext(UserContext);
  const rawData = location.state?.atsData || null;
  const parsedData = rawData?.data || rawData || profile || null;

  if (!parsedData) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
        <FileSearch className="w-16 h-16 text-indigo-200 dark:text-indigo-900/50" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">No Analysis Data Found</h1>
          <p className="text-gray-500 mt-2 max-w-md">You haven't analyzed a resume yet, or the session data expired. Upload a resume to generate an ATS compatibility report.</p>
        </div>
        <Link to="/resume-upload">
          <Button>Go to Resume Upload</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-text">ATS Analysis Dashboard</h1>
          <p className="text-gray-500 mt-1">Review the data extracted from your resume for optimization.</p>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-primary">{parsedData.score || 0}</div>
          <div className="text-sm font-medium text-gray-500">ATS Score</div>
        </div>
      </div>

      {parsedData.feedback && (
        <Card className="border-l-4 border-l-primary">
          <h2 className="text-xl font-bold text-text mb-4">Feedback & Improvement</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-green-50 dark:bg-green-900/10 p-4 rounded-lg">
              <h3 className="font-bold text-green-700 dark:text-green-500 flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5" /> Strengths
              </h3>
              <ul className="space-y-2">
                {parsedData.feedback.strengths?.length > 0 ? parsedData.feedback.strengths.map((strength, i) => (
                  <li key={i} className="text-sm text-green-800 dark:text-green-400 flex items-start gap-2">
                    <span className="mt-0.5 mt-0.5 text-green-500 font-black">•</span> {strength}
                  </li>
                )) : <li className="text-sm text-gray-500">No major strengths isolated.</li>}
              </ul>
            </div>
            
            <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-lg">
              <h3 className="font-bold text-red-700 dark:text-red-500 flex items-center gap-2 mb-3">
                <XCircle className="w-5 h-5" /> Weaknesses
              </h3>
              <ul className="space-y-2">
                {parsedData.feedback.weaknesses?.length > 0 ? parsedData.feedback.weaknesses.map((weakness, i) => (
                  <li key={i} className="text-sm text-red-800 dark:text-red-400 flex items-start gap-2">
                    <span className="mt-0.5 text-red-500 font-black">•</span> {weakness}
                  </li>
                )) : <li className="text-sm text-gray-500">No major weaknesses.</li>}
              </ul>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-lg">
              <h3 className="font-bold text-blue-700 dark:text-blue-500 flex items-center gap-2 mb-3">
                <Lightbulb className="w-5 h-5" /> Suggestions
              </h3>
              <ul className="space-y-2">
                {parsedData.feedback.suggestions?.length > 0 ? parsedData.feedback.suggestions.map((suggestion, i) => (
                  <li key={i} className="text-sm text-blue-800 dark:text-blue-400 flex items-start gap-2">
                    <span className="mt-0.5 text-blue-500 font-black">•</span> {suggestion}
                  </li>
                )) : <li className="text-sm text-gray-500">Resume looks solid.</li>}
              </ul>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Skills Section */}
        <div className="md:col-span-1 space-y-6">
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <h2 className="text-lg font-bold text-text">Extracted Skills</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {parsedData.skills?.map((skill, i) => (
                <Badge key={i} variant="primary">{skill}</Badge>
              ))}
              {(!parsedData.skills || parsedData.skills.length === 0) && (
                <p className="text-sm text-gray-500">No core skills detected.</p>
              )}
            </div>
          </Card>
        </div>

        {/* Experience & Education Section */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center gap-2 mb-6">
              <Briefcase className="w-5 h-5 text-accent" />
              <h2 className="text-lg font-bold text-text">Work Experience</h2>
            </div>
            <div className="space-y-6">
              {typeof parsedData.experience === 'string' ? (
                <div className="flex gap-4">
                  <div className="w-3 h-3 rounded-full bg-accent mt-2 shrink-0 relative z-10"></div>
                  <div>
                    <h3 className="font-bold text-text text-lg">Overall Experience</h3>
                    <p className="text-primary font-medium mt-1">{parsedData.experience}</p>
                  </div>
                </div>
              ) : (
                <>
                  {parsedData.experience?.map((exp, i) => (
                    <div key={i} className="flex gap-4 relative">
                      {i !== parsedData.experience.length - 1 && (
                        <div className="absolute left-1.5 top-8 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
                      )}
                      <div className="w-3 h-3 rounded-full bg-accent mt-2 shrink-0 relative z-10"></div>
                      <div>
                        <h3 className="font-bold text-text text-lg">{exp.role || exp.title}</h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                        <p className="text-sm text-gray-500 mt-1">{exp.duration || exp.dates}</p>
                      </div>
                    </div>
                  ))}
                  {(!parsedData.experience || parsedData.experience.length === 0) && (
                    <p className="text-sm text-gray-500">No formal experience parsed.</p>
                  )}
                </>
              )}
            </div>
          </Card>

          {parsedData.projects?.length > 0 && (
            <Card>
              <div className="flex items-center gap-2 mb-6">
                <Code className="w-5 h-5 text-indigo-500" />
                <h2 className="text-lg font-bold text-text">Projects & Achievements</h2>
              </div>
              <div className="space-y-4">
                {parsedData.projects.map((proj, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-indigo-400 mt-2.5 shrink-0"></div>
                    <div>
                      <h3 className="font-bold text-text">{typeof proj === 'string' ? proj : (proj.name || proj.title)}</h3>
                      {typeof proj !== 'string' && proj.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{proj.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          <Card>
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-5 h-5 text-gray-500" />
              <h2 className="text-lg font-bold text-text">Education</h2>
            </div>
            <div className="space-y-6">
              {typeof parsedData.education === 'string' ? (
                <div className="flex gap-4">
                  <div className="w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600 mt-2 shrink-0"></div>
                  <div>
                    <h3 className="font-bold text-text text-lg">Academic Profile</h3>
                    <p className="text-gray-500 font-medium mt-1">{parsedData.education}</p>
                  </div>
                </div>
              ) : (
                <>
                  {parsedData.education?.map((edu, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600 mt-2 shrink-0"></div>
                      <div>
                        <h3 className="font-bold text-text text-lg">{edu.degree}</h3>
                        <p className="text-gray-500 font-medium">{edu.university || edu.institution}</p>
                        <p className="text-sm text-gray-500 mt-1">{edu.year || edu.dates}</p>
                      </div>
                    </div>
                  ))}
                  {(!parsedData.education || parsedData.education.length === 0) && (
                    <p className="text-sm text-gray-500">No education milestones isolated.</p>
                  )}
                </>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
