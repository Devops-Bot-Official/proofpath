/*
  ProofPath Demo API - Frontend-only mock backend
  Provides in-memory + localStorage simulated data and async functions with random latency and failure.
*/
import { differenceInDays } from 'date-fns';

export type GoalStatus = 'ACTIVE' | 'COMPLETED' | 'FAILED';
export type CircleStatus = 'UPCOMING' | 'ACTIVE' | 'COMPLETED';

export interface UserStats {
  successRate: number;
  goalsCreated: number;
  btcStaked: number;
  btcDonated: number;
  completed: number;
  failed: number;
}

export interface User {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  bio?: string;
  tags: string[];
  balanceBTC: number;
  stats: UserStats;
  followingIds: string[];
  preferences?: {
    defaultCategory?: string;
    defaultFailureDestination?: string;
    notifyDeadline?: boolean;
    notifyComments?: boolean;
  };
}

export interface GoalUpdate {
  id: string;
  date: number;
  note: string;
  progress: number; // 0-100
}

export interface Comment {
  id: string;
  userId: string;
  date: number;
  message: string;
}

export interface GoalOutcome {
  successReturnedBTC?: number;
  failureDestination?: string;
  failureDonatedBTC?: number;
  completedAt?: number;
  failedAt?: number;
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  proofType: string; // 'Text' | 'Link'
  stakeBTC: number;
  deadline: number; // timestamp
  visibility: 'PUBLIC' | 'PRIVATE';
  status: GoalStatus;
  progress: number; // 0-100
  progressUpdates: GoalUpdate[];
  supporters: number;
  skeptics: number;
  cheerCount: number;
  outcome?: GoalOutcome;
  tags: string[];
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  comments: Comment[];
  lastActivity: number;
}

export interface CircleParticipant {
  userId: string;
  goalId?: string;
}

export interface Circle {
  id: string;
  name: string;
  description: string;
  status: CircleStatus;
  deadline: number;
  poolBTC: number;
  participants: CircleParticipant[];
  rules: string;
  progress: number; // overall progress 0-100
}

export interface LeaderboardEntry {
  userId: string;
  rank: number;
  successRate: number;
  goalsCompleted: number;
  totalGoals: number;
  btcStaked: number;
  btcDonated: number;
}

export interface GoalInput {
  title: string;
  category: string;
  description: string;
  proofType: string;
  stakeBTC: number;
  deadline: number;
  visibility: 'PUBLIC' | 'PRIVATE';
  failureDestination: string;
}

interface DataStore {
  users: User[];
  goals: Goal[];
  circles: Circle[];
  currentUserId: string;
}

const LS_KEY = 'proofpath_data_v1';

const randomId = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
const latency = () => 300 + Math.floor(Math.random() * 500); // 300-800ms
const shouldFail = () => Math.random() < 0.1; // 10% chance

function save(store: DataStore) {
  localStorage.setItem(LS_KEY, JSON.stringify(store));
}
function load(): DataStore | null {
  const raw = localStorage.getItem(LS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DataStore;
  } catch {
    return null;
  }
}

function seed(): DataStore {
  const users: User[] = [
    {
      id: 'u1',
      name: 'Alex Carter',
      username: 'alex',
      avatarUrl: 'https://images.pexels.com/photos/4069291/pexels-photo-4069291.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      bio: 'Founder & builder. Betting BTC on shipping.',
      tags: ['Founder', 'Developer'],
      balanceBTC: 0.0055,
      stats: { successRate: 78, goalsCreated: 8, btcStaked: 0.025, btcDonated: 0.004, completed: 6, failed: 2 },
      followingIds: ['u2', 'u3'],
      preferences: { defaultCategory: 'Startup', defaultFailureDestination: 'Open Source Fund', notifyDeadline: true, notifyComments: true },
    },
    {
      id: 'u2',
      name: 'Maya Singh',
      username: 'maya',
      avatarUrl: 'https://images.pexels.com/photos/8085257/pexels-photo-8085257.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      bio: 'Open source contributor.',
      tags: ['Developer', 'Open Source'],
      balanceBTC: 0.0032,
      stats: { successRate: 85, goalsCreated: 10, btcStaked: 0.03, btcDonated: 0.003, completed: 8, failed: 2 },
      followingIds: ['u1'],
      preferences: { defaultCategory: 'Open Source', defaultFailureDestination: 'Open Source Fund', notifyDeadline: false, notifyComments: true },
    },
    {
      id: 'u3',
      name: 'Leo Park',
      username: 'leo',
      avatarUrl: 'https://images.pexels.com/photos/7988747/pexels-photo-7988747.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      bio: 'Student, learning daily. #100DaysOfCode',
      tags: ['Student', 'Learning'],
      balanceBTC: 0.0018,
      stats: { successRate: 66, goalsCreated: 5, btcStaked: 0.01, btcDonated: 0.002, completed: 3, failed: 2 },
      followingIds: ['u1'],
      preferences: { defaultCategory: 'Learning', defaultFailureDestination: 'Charity A', notifyDeadline: true, notifyComments: false },
    },
  ];

  const now = Date.now();

  const goals: Goal[] = [
    {
      id: 'g1',
      userId: 'u1',
      title: 'Ship MVP in 30 days',
      description: 'Build and launch a minimal product with core features.',
      category: 'Startup',
      proofType: 'Text',
      stakeBTC: 0.001,
      deadline: now + 30 * 24 * 60 * 60 * 1000,
      visibility: 'PUBLIC',
      status: 'ACTIVE',
      progress: 60,
      progressUpdates: [
        { id: randomId(), date: now - 5 * 24 * 60 * 60 * 1000, note: 'Defined scope & architecture.', progress: 20 },
        { id: randomId(), date: now - 2 * 24 * 60 * 60 * 1000, note: 'Implemented core API endpoints.', progress: 45 },
        { id: randomId(), date: now - 1 * 24 * 60 * 60 * 1000, note: 'Basic UI screens done.', progress: 60 },
      ],
      supporters: 23,
      skeptics: 4,
      cheerCount: 41,
      outcome: { failureDestination: 'Open Source Fund' },
      tags: ['MVP', 'Product'],
      difficulty: 'Medium',
      comments: [
        { id: randomId(), userId: 'u2', date: now - 2 * 24 * 60 * 60 * 1000, message: 'You got this! Ship small, iterate fast.' },
      ],
      lastActivity: now - 12 * 60 * 60 * 1000,
    },
    {
      id: 'g2',
      userId: 'u2',
      title: 'Open source docs refresh',
      description: 'Update documentation and examples for our OSS project.',
      category: 'Open Source',
      proofType: 'Link',
      stakeBTC: 0.0008,
      deadline: now + 10 * 24 * 60 * 60 * 1000,
      visibility: 'PUBLIC',
      status: 'COMPLETED',
      progress: 100,
      progressUpdates: [
        { id: randomId(), date: now - 7 * 24 * 60 * 60 * 1000, note: 'Audited existing docs.', progress: 30 },
        { id: randomId(), date: now - 3 * 24 * 60 * 60 * 1000, note: 'Wrote guides & improved examples.', progress: 80 },
        { id: randomId(), date: now - 1 * 24 * 60 * 60 * 1000, note: 'Published and verified links.', progress: 100 },
      ],
      supporters: 10,
      skeptics: 1,
      cheerCount: 20,
      outcome: { successReturnedBTC: 0.0008, completedAt: now - 1 * 24 * 60 * 60 * 1000 },
      tags: ['Docs', 'Community'],
      difficulty: 'Easy',
      comments: [],
      lastActivity: now - 1 * 24 * 60 * 60 * 1000,
    },
    {
      id: 'g3',
      userId: 'u3',
      title: '100 Days of Code - 20 days streak',
      description: 'Code daily for at least 1 hour. Log progress and repos.',
      category: 'Learning',
      proofType: 'Text',
      stakeBTC: 0.0005,
      deadline: now + 20 * 24 * 60 * 60 * 1000,
      visibility: 'PUBLIC',
      status: 'FAILED',
      progress: 40,
      progressUpdates: [
        { id: randomId(), date: now - 15 * 24 * 60 * 60 * 1000, note: 'Day 1-5: setup environment.', progress: 10 },
        { id: randomId(), date: now - 10 * 24 * 60 * 60 * 1000, note: 'Day 6-10: practiced algorithms.', progress: 25 },
        { id: randomId(), date: now - 5 * 24 * 60 * 60 * 1000, note: 'Day 11-15: interruptions...', progress: 40 },
      ],
      supporters: 3,
      skeptics: 8,
      cheerCount: 9,
      outcome: { failureDestination: 'Charity A', failureDonatedBTC: 0.0005, failedAt: now - 2 * 24 * 60 * 60 * 1000 },
      tags: ['Coding', 'Discipline'],
      difficulty: 'Hard',
      comments: [
        { id: randomId(), userId: 'u1', date: now - 4 * 24 * 60 * 60 * 1000, message: 'Keep going, small wins add up.' },
      ],
      lastActivity: now - 2 * 24 * 60 * 60 * 1000,
    },
  ];

  const circles: Circle[] = [
    {
      id: 'c1',
      name: 'Weekend MVP Sprint',
      description: 'Build and demo an MVP over the weekend. Shared accountability pool.',
      status: 'UPCOMING',
      deadline: now + 3 * 24 * 60 * 60 * 1000,
      poolBTC: 0.02,
      participants: [
        { userId: 'u1', goalId: 'g1' },
        { userId: 'u2', goalId: 'g2' },
      ],
      rules: 'If 80% of members complete, BTC is returned. Otherwise donated to Open Source Fund.',
      progress: 70,
    },
    {
      id: 'c2',
      name: '100 Days of Code Circle',
      description: 'Daily coding streak challenge. Cheer each other with small BTC stakes.',
      status: 'ACTIVE',
      deadline: now + 50 * 24 * 60 * 60 * 1000,
      poolBTC: 0.05,
      participants: [
        { userId: 'u3', goalId: 'g3' },
      ],
      rules: 'Return if >70% hit streaks, else donate to education fund.',
      progress: 45,
    },
  ];

  const store: DataStore = {
    users,
    goals,
    circles,
    currentUserId: 'u1',
  };
  save(store);
  return store;
}

let STORE: DataStore = load() || seed();

function simulate<T>(fn: () => T): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail()) {
        reject(new Error('Mock API error. Please try again.'));
        return;
      }
      try {
        const result = fn();
        save(STORE);
        resolve(result);
      } catch (e) {
        reject(e);
      }
    }, latency());
  });
}

function userById(id: string): User | undefined {
  return STORE.users.find(u => u.id === id);
}

export async function getCurrentUser(): Promise<User> {
  return simulate(() => {
    const u = userById(STORE.currentUserId);
    if (!u) throw new Error('Current user not found');
    return u;
  });
}

export async function getFeed(filter?: string, search?: string): Promise<Goal[]> {
  return simulate(() => {
    let goals = [...STORE.goals].sort((a, b) => b.lastActivity - a.lastActivity);
    if (filter === 'following') {
      const me = userById(STORE.currentUserId);
      if (me) goals = goals.filter(g => me.followingIds.includes(g.userId));
    } else if (filter === 'popular') {
      goals = goals.filter(g => g.cheerCount > 10);
    } else if (filter === 'ending') {
      goals = goals.sort((a, b) => a.deadline - b.deadline);
    }
    if (search && search.trim()) {
      const s = search.toLowerCase();
      goals = goals.filter(g => g.title.toLowerCase().includes(s) || (userById(g.userId)?.name.toLowerCase().includes(s) || false));
    }
    return goals;
  });
}

export async function getGoals(): Promise<Goal[]> {
  return simulate(() => [...STORE.goals]);
}

export async function getMyGoals(): Promise<Goal[]> {
  return simulate(() => STORE.goals.filter(g => g.userId === STORE.currentUserId));
}

export async function getGoalById(id: string): Promise<Goal> {
  return simulate(() => {
    const g = STORE.goals.find(g => g.id === id);
    if (!g) throw new Error('Goal not found');
    return g;
  });
}

export async function createGoal(input: GoalInput): Promise<Goal> {
  return simulate(() => {
    const me = userById(STORE.currentUserId);
    if (!me) throw new Error('User not found');
    if (input.stakeBTC <= 0) throw new Error('Stake must be greater than 0');
    if (input.stakeBTC > me.balanceBTC) throw new Error('Insufficient BTC balance');
    me.balanceBTC = parseFloat((me.balanceBTC - input.stakeBTC).toFixed(8));
    me.stats.goalsCreated += 1;
    me.stats.btcStaked = parseFloat((me.stats.btcStaked + input.stakeBTC).toFixed(8));

    const newGoal: Goal = {
      id: randomId(),
      userId: me.id,
      title: input.title,
      description: input.description,
      category: input.category,
      proofType: input.proofType,
      stakeBTC: input.stakeBTC,
      deadline: input.deadline,
      visibility: input.visibility,
      status: 'ACTIVE',
      progress: 0,
      progressUpdates: [],
      supporters: 0,
      skeptics: 0,
      cheerCount: 0,
      outcome: { failureDestination: input.failureDestination },
      tags: [input.category],
      difficulty: 'Medium',
      comments: [],
      lastActivity: Date.now(),
    };

    STORE.goals.push(newGoal);
    return newGoal;
  });
}

export async function updateGoal(id: string, updates: Partial<Goal>): Promise<Goal> {
  return simulate(() => {
    const idx = STORE.goals.findIndex(g => g.id === id);
    if (idx === -1) throw new Error('Goal not found');
    const goal = STORE.goals[idx];
    const merged: Goal = { ...goal, ...updates, lastActivity: Date.now() };

    // Handle status transitions
    if (updates.progress !== undefined) {
      merged.progress = Math.max(0, Math.min(100, updates.progress));
      if (merged.progress >= 100 && merged.status !== 'COMPLETED') {
        merged.status = 'COMPLETED';
        const owner = userById(merged.userId);
        if (owner) {
          owner.balanceBTC = parseFloat((owner.balanceBTC + merged.stakeBTC).toFixed(8));
          owner.stats.completed += 1;
          owner.stats.successRate = Math.round((owner.stats.completed / Math.max(1, owner.stats.goalsCreated)) * 100);
        }
        merged.outcome = { ...merged.outcome, successReturnedBTC: merged.stakeBTC, completedAt: Date.now() };
      }
    }

    if (updates.status === 'FAILED' && goal.status !== 'FAILED') {
      merged.status = 'FAILED';
      const owner = userById(merged.userId);
      if (owner) {
        owner.stats.failed += 1;
        owner.stats.btcDonated = parseFloat((owner.stats.btcDonated + merged.stakeBTC).toFixed(8));
        owner.stats.successRate = Math.round((owner.stats.completed / Math.max(1, owner.stats.goalsCreated)) * 100);
      }
      merged.outcome = { ...merged.outcome, failureDonatedBTC: merged.stakeBTC, failedAt: Date.now() };
    }

    STORE.goals[idx] = merged;
    return merged;
  });
}

export async function logProgress(goalId: string, note: string, progress: number): Promise<Goal> {
  return simulate(() => {
    const g = STORE.goals.find(gg => gg.id === goalId);
    if (!g) throw new Error('Goal not found');
    const update: GoalUpdate = { id: randomId(), date: Date.now(), note, progress: Math.max(0, Math.min(100, progress)) };
    g.progressUpdates.push(update);
    g.progress = update.progress;
    g.lastActivity = Date.now();
    // Apply completion if 100%
    if (g.progress >= 100 && g.status !== 'COMPLETED') {
      g.status = 'COMPLETED';
      const owner = userById(g.userId);
      if (owner) {
        owner.balanceBTC = parseFloat((owner.balanceBTC + g.stakeBTC).toFixed(8));
        owner.stats.completed += 1;
        owner.stats.successRate = Math.round((owner.stats.completed / Math.max(1, owner.stats.goalsCreated)) * 100);
      }
      g.outcome = { ...g.outcome, successReturnedBTC: g.stakeBTC, completedAt: Date.now() };
    }
    return g;
  });
}

export async function cheerGoal(goalId: string): Promise<Goal> {
  return simulate(() => {
    const g = STORE.goals.find(gg => gg.id === goalId);
    if (!g) throw new Error('Goal not found');
    g.cheerCount += 1;
    g.supporters += 1;
    g.lastActivity = Date.now();
    return g;
  });
}

export async function addComment(goalId: string, userId: string, message: string): Promise<Comment> {
  return simulate(() => {
    const g = STORE.goals.find(gg => gg.id === goalId);
    if (!g) throw new Error('Goal not found');
    const c: Comment = { id: randomId(), userId, date: Date.now(), message };
    g.comments.push(c);
    g.lastActivity = Date.now();
    return c;
  });
}

export async function getCircles(): Promise<Circle[]> {
  return simulate(() => [...STORE.circles]);
}

export async function getCircleById(id: string): Promise<Circle> {
  return simulate(() => {
    const c = STORE.circles.find(cc => cc.id === id);
    if (!c) throw new Error('Circle not found');
    return c;
  });
}

export async function joinCircle(circleId: string): Promise<Circle> {
  return simulate(() => {
    const c = STORE.circles.find(cc => cc.id === circleId);
    const me = userById(STORE.currentUserId);
    if (!c || !me) throw new Error('Not found');
    if (!c.participants.find(p => p.userId === me.id)) {
      c.participants.push({ userId: me.id });
      c.poolBTC = parseFloat((c.poolBTC + 0.0005).toFixed(8));
      c.lastActivity = Date.now?.() || c.deadline;
    }
    return c;
  });
}

export async function getLeaderboard(range: 'all' | '30' | '7' = 'all'): Promise<LeaderboardEntry[]> {
  return simulate(() => {
    const entries: LeaderboardEntry[] = STORE.users.map(u => ({
      userId: u.id,
      rank: 0,
      successRate: u.stats.successRate,
      goalsCompleted: u.stats.completed,
      totalGoals: u.stats.goalsCreated,
      btcStaked: u.stats.btcStaked,
      btcDonated: u.stats.btcDonated,
    }));
    entries.sort((a, b) => b.successRate - a.successRate || b.goalsCompleted - a.goalsCompleted);
    entries.forEach((e, i) => (e.rank = i + 1));
    return entries;
  });
}

export async function getProfile(userId: string): Promise<{ user: User; goals: { active: Goal[]; completed: Goal[]; failed: Goal[] } } > {
  return simulate(() => {
    const user = userById(userId);
    if (!user) throw new Error('User not found');
    const goals = STORE.goals.filter(g => g.userId === userId);
    return {
      user,
      goals: {
        active: goals.filter(g => g.status === 'ACTIVE'),
        completed: goals.filter(g => g.status === 'COMPLETED'),
        failed: goals.filter(g => g.status === 'FAILED'),
      },
    };
  });
}

export async function updateProfile(userId: string, updates: Partial<User>): Promise<User> {
  return simulate(() => {
    const idx = STORE.users.findIndex(u => u.id === userId);
    if (idx === -1) throw new Error('User not found');
    const merged: User = { ...STORE.users[idx], ...updates };
    STORE.users[idx] = merged;
    return merged;
  });
}

export async function addFunds(amount: number): Promise<User> {
  return simulate(() => {
    if (amount <= 0) throw new Error('Amount must be > 0');
    const me = userById(STORE.currentUserId);
    if (!me) throw new Error('User not found');
    me.balanceBTC = parseFloat((me.balanceBTC + amount).toFixed(8));
    return me;
  });
}

export async function toggleFollow(targetUserId: string): Promise<User> {
  return simulate(() => {
    const me = userById(STORE.currentUserId);
    if (!me) throw new Error('User not found');
    const idx = me.followingIds.indexOf(targetUserId);
    if (idx === -1) me.followingIds.push(targetUserId);
    else me.followingIds.splice(idx, 1);
    return me;
  });
}

export function daysLeft(deadline: number): number {
  return Math.max(0, differenceInDays(deadline, Date.now()));
}
