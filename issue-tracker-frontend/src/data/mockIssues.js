export const mockIssues = [
  {
    id: 'ISS-1001',
    title: 'Login button not responding on mobile',
    priority: 'HIGH',
    status: 'OPEN',
    assignedTo: 'Aarav',
    category: 'UI',
    createdAt: '2026-05-21',
    description:
      'On smaller screens (≤ 360px), the login button becomes unclickable due to overlay.',
    comments: [
      { id: 'c1', by: 'Meera', text: 'Reproduced on Android 13. Overlay is from header.', at: '09:20' },
      { id: 'c2', by: 'Aarav', text: 'Working on CSS fix. Will update soon.', at: '10:05' },
    ],
  },
  {
    id: 'ISS-1002',
    title: 'API returns 401 after token refresh',
    priority: 'MEDIUM',
    status: 'PENDING',
    assignedTo: 'Sana',
    category: 'Auth',
    createdAt: '2026-05-22',
    description: 'Intermittent 401 response when access token expires.',
    comments: [{ id: 'c3', by: 'Sana', text: 'Need to confirm gateway refresh flow.', at: '11:12' }],
  },
  {
    id: 'ISS-1003',
    title: 'Reports page takes too long to load',
    priority: 'LOW',
    status: 'CLOSED',
    assignedTo: 'Rahul',
    category: 'Performance',
    createdAt: '2026-05-20',
    description: 'Large payload slows down charts rendering.',
    comments: [{ id: 'c4', by: 'Rahul', text: 'Optimized queries + caching. Fixed.', at: '14:45' }],
  },
  {
    id: 'ISS-1004',
    title: 'Attachment upload fails for .png files',
    priority: 'HIGH',
    status: 'OPEN',
    assignedTo: 'Neha',
    category: 'Upload',
    createdAt: '2026-05-23',
    description: 'Server responds with 415 Unsupported Media Type.',
    comments: [{ id: 'c5', by: 'Neha', text: 'Suspect content-type mismatch. Investigating.', at: '17:10' }],
  },
]

export function getMockIssueById(issueId) {
  return mockIssues.find((i) => i.id === issueId) || null
}

