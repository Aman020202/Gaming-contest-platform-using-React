// src/mockData.js

export const mockUser = {
  _id: 'u123',
  username: 'GamerPro',
  email: 'pro@gamer.com',
  inGameName: 'xX_GamerPro_Xx',
  phone: '9876543210',
  stats: {
    xp: 4500,
    wins: 12,
    losses: 4,
  }
};

export const mockTournaments = [
  {
    _id: 't1',
    name: 'Weekend Showdown',
    game: 'Full Map - Solo',
    status: 'upcoming',
    entryFee: 50,
    maxTeams: 48,
    teams: Array(15).fill({}),
    startDate: new Date(Date.now() + 86400000).toISOString(),
    prize: '₹2040'
  },
  {
    _id: 't2',
    name: 'Pro League S2',
    game: 'Full Map - Squad',
    status: 'ongoing',
    entryFee: 100,
    maxTeams: 12,
    teams: Array(12).fill({}),
    startDate: new Date(Date.now() - 3600000).toISOString(),
    prize: '₹1020'
  },
  {
    _id: 't3',
    name: 'CS Open Cup',
    game: 'Clash Squad 4v4',
    status: 'completed',
    entryFee: 0,
    maxTeams: 2,
    teams: Array(2).fill({}),
    startDate: new Date(Date.now() - 86400000).toISOString(),
    prize: 'Free'
  },
  {
    _id: 't4',
    name: 'Masters Solo',
    game: 'Full Map - Solo',
    status: 'completed',
    entryFee: 200,
    maxTeams: 48,
    teams: Array(48).fill({}),
    startDate: new Date(Date.now() - 172800000).toISOString(),
    prize: '₹8160'
  }
];

export const mockMatches = [
  {
    _id: 'm1',
    tournament: { name: 'Pro League S2' },
    status: 'live',
    teams: ['Team Alpha', 'Team Beta', 'Team Gamma']
  }
];

export const mockLeaderboard = [
  { _id: 'l1', username: 'Ninja', wins: 45, xp: 12000 },
  { _id: 'l2', username: 'Shadow', wins: 38, xp: 10500 },
  { _id: 'l3', username: 'Striker', wins: 33, xp: 9000 },
  { _id: 'l4', username: 'GamerPro', wins: 28, xp: 8200 },
  { _id: 'l5', username: 'Viper', wins: 25, xp: 7500 },
];

export const mockTeams = [
  { _id: 'team1', name: 'Alpha Squad', leader: { username: 'Ninja' }, members: [{ username: 'Ninja' }, { username: 'Shadow' }], status: 'active' },
  { _id: 'team2', name: 'Beta Force', leader: { username: 'Striker' }, members: [{ username: 'Striker' }, { username: 'Viper' }], status: 'active' }
];

export const mockDashboardData = {
  user: mockUser,
  stats: mockUser.stats,
  upcomingOperations: [{ id: 't1', name: 'Weekend Showdown', game: 'Full Map - Solo', date: 'Tomorrow', mySlot: 5 }],
  ongoingOperations: [{ id: 't2', name: 'Pro League S2', game: 'Full Map - Squad', date: 'Live Now', mySlot: 10 }],
  completedOperations: [{ id: 't3', name: 'CS Open Cup', game: 'Clash Squad 4v4', prize: 'Free' }, { id: 't4', name: 'Masters Solo', game: 'Full Map - Solo', prize: '₹8160' }]
};
