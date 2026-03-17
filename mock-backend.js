const http = require('http');
const url = require('url');

const PORT = 3000;

function sendJSON(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => (data += chunk));
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const parsed = url.parse(req.url, true);
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);

  if (req.method === 'POST' && parsed.pathname === '/search/resumes') {
    try {
      const body = await parseBody(req);
      console.log('Received search request:', body);

      const sample = {
        query: body.query || 'test',
        searchType: body.searchType || 'vector',
        topK: body.topK || 5,
        resultCount: 3,
        duration: 120,
        results: [
          {
            candidateId: 'c1',
            name: 'Jane Doe',
            email: 'jane@example.com',
            phoneNumber: '+1-555-123-4567',
            score: 0.92,
            experienceYears: 5,
            content: 'Experienced Python developer with expertise in ML and data engineering.',
          },
          {
            candidateId: 'c2',
            name: 'John Smith',
            email: 'john@example.com',
            phoneNumber: '+1-555-987-6543',
            score: 0.87,
            experienceYears: 4,
            content: 'Backend developer experienced in Java and AWS.'
          },
          {
            candidateId: 'c3',
            name: 'Alex Johnson',
            score: 0.81,
            experienceYears: 3,
            content: 'QA automation engineer with Cypress and Selenium experience.'
          }
        ]
      };

      // simulate small delay
      setTimeout(() => sendJSON(res, 200, sample), 120);
    } catch (err) {
      console.error('Error parsing body', err);
      sendJSON(res, 400, { error: 'invalid json' });
    }
    return;
  }

  if (req.method === 'GET' && parsed.pathname && parsed.pathname.startsWith('/candidate/')) {
    const id = parsed.pathname.split('/').pop();
    console.log('Candidate fetch for id', id);
    const candidate = {
      _id: id,
      name: id === 'c1' ? 'Jane Doe' : id === 'c2' ? 'John Smith' : 'Alex Johnson',
      email: id === 'c1' ? 'jane@example.com' : id === 'c2' ? 'john@example.com' : undefined,
      phoneNumber: id === 'c1' ? '+1-555-123-4567' : id === 'c2' ? '+1-555-987-6543' : undefined,
      location: 'San Francisco, CA',
      title: 'Software Engineer',
      company: 'DemoCorp',
      skills: ['Python', 'AWS', 'Docker'],
      experience: [
        { company: 'DemoCorp', title: 'SWE', duration: '2021-Present', description: 'Worked on APIs.' }
      ],
      education: [{ degree: 'B.S. Computer Science', institution: 'State University', year: '2018' }],
      projects: [{ title: 'ML Pipeline', description: 'Built ETL and model training pipeline.' }],
      certifications: ['AWS Certified Solutions Architect'],
      processedAt: new Date().toISOString(),
    };

    // small delay to simulate network
    setTimeout(() => sendJSON(res, 200, candidate), 80);
    return;
  }

  // default
  sendJSON(res, 404, { error: 'not found' });
});

server.listen(PORT, () => {
  console.log(`Mock backend listening on http://localhost:${PORT}`);
});

// graceful shutdown
process.on('SIGINT', () => {
  console.log('Shutting down mock backend');
  server.close(() => process.exit(0));
});
