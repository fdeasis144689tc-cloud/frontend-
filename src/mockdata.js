export const mockdata = [
  { id: 'bsit', code: 'BSIT', name: 'BS in Information Technology', type: "Bachelor's", duration: '4 Years', units: 150, status: 'Active', description: 'Focuses on software, networking, and security.' },
  { id: 'bscs', code: 'BSCS', name: 'BS in Computer Science', type: "Bachelor's", duration: '4 Years', units: 155, status: 'Active', description: 'Focuses on algorithms and computing theory.' },
  { id: 'bscpe', code: 'BSCpE', name: 'BS in Computer Engineering', type: "Bachelor's", duration: '4 Years', units: 160, status: 'Under Review', description: 'Hardware and software integration.' }
];

export const mockSubjects = [
  { code: 'IT101', title: 'Intro to Computing', units: 3, term: 'First Semester', programId: 'bsit', preReq: 'None', coReq: 'None', desc: 'Basics of hardware/software.' },
  { code: 'IT102', title: 'Computer Programming 1', units: 3, term: 'Second Semester', programId: 'bsit', preReq: 'IT101', coReq: 'None', desc: 'Logic formulation and C++.' },
  { code: 'CS101', title: 'Discrete Math', units: 3, term: 'First Semester', programId: 'bscs', preReq: 'None', coReq: 'None', desc: 'Mathematical structures.' }
];