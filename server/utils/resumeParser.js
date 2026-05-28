const pdf = require('pdf-parse');
const fs = require('fs');
const path = require('path');

/**
 * Parses a resume file and extracts basic information
 * @param {string} filePath - Path to the uploaded file
 * @returns {Promise<object>} - Extracted details (name, email, phone, skills, education)
 */
exports.parseResume = async (filePath) => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        console.log('Parsing file:', filePath, 'Size:', dataBuffer.length);
        const data = await pdf(dataBuffer);
        const text = data.text;
        console.log('Raw text extracted length:', text.length);

        // Simple Regex-based extraction (Basic NLP replacement)
        const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi;
        const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
        
        const emails = text.match(emailRegex) || [];
        const phones = text.match(phoneRegex) || [];

        // Simple Skills detection (expanded for your resume)
        const commonSkills = [
            'React', 'Node.js', 'Express', 'MongoDB', 'Python', 'JavaScript', 'TypeScript', 'Java', 'C', 'SQL', 'Docker', 'AWS', 
            'Git', 'GitHub', 'HTML', 'CSS', 'Tailwind', 'Neon', 'PowerBI', 'Jira', 'PostgreSQL', 'Redux', 'REST API',
            'Full Stack', 'Frontend', 'Backend', 'AI', 'Machine Learning', 'Face Detection'
        ];
        const detectedSkills = commonSkills.filter(skill => {
            // Use word boundary to avoid matching "C" in "React"
            const escapedSkill = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(`\\b${escapedSkill}\\b`, 'i');
            return regex.test(text);
        });

        // Enhanced Education detection for your specific format
        const eduKeywords = ['B.E', 'Bachelor', 'Information Science', 'GM Institute', 'University', 'College', 'Pre University'];
        const lines = text.split('\n');
        let detectedEducation = "";
        
        // Find the line containing the highest degree or institution
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line.includes('B.E') || line.includes('Information Science')) {
                detectedEducation = line;
                // Check if next line has the institute name
                if (i + 1 < lines.length && (lines[i+1].includes('GM Institute') || lines[i+1].includes('Technology'))) {
                    detectedEducation += ` - ${lines[i+1].trim()}`;
                }
                break;
            }
        }
        
        if (!detectedEducation) {
            for (const line of lines) {
                if (eduKeywords.some(kw => line.includes(kw))) {
                    detectedEducation = line.trim();
                    break;
                }
            }
        }

        return {
            email: emails[0] || "",
            phone: phones[0] || "",
            skills: detectedSkills,
            education: detectedEducation
        };
    } catch (error) {
        console.error('Error parsing resume:', error);
        return null;
    }
};
