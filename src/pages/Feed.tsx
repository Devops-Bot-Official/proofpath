import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getFeed, Goal, User, getGoals, getCurrentUser } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { GoalCard } from '@/components/GoalCard';

export default function Feed() {
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const { data: user } = useQuery<User>({ queryKey: ['me'], queryFn: getCurrentUser });
  const { data, isLoading, error, refetch } = useQuery<Goal[]>({ queryKey: ['feed', filter, search], queryFn: () => getFeed(filter === 'all' ? undefined : filter, search) });

  const usersById = useMemo<Record<string, User>>(() => {
    // For demo, derive owners from goals list; in real app we'd fetch users
    const map: Record<string, User> = {};
    if (user) map[user.id] = user;
    // This is a simplification; owner data used in GoalCard can fetch via separate queries if needed
    return map;
  }, [user]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-3">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-full md:w-48"><SelectValue placeholder="Filter" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All goals</SelectItem>
                <SelectItem value="following">People I follow</SelectItem>
                <SelectItem value="popular">Popular</SelectItem>
                <SelectItem value="ending">Ending soon</SelectItem>
              </SelectContent>
            </Select>
            <Input placeholder="Search goals or users" value={search} onChange={(e) => setSearch(e.target.value)} />
            <Button variant="outline" onClick={() => refetch()}>Refresh</Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      )}
      {error && (
        <Card>
          <CardContent className="pt-6 text-red-400">Something went wrong loading your data. <Button variant="secondary" className="ml-2" onClick={() => refetch()}>Retry</Button></CardContent>
        </Card>
      )}
      {!isLoading && !error && (
        <div className="space-y-4">
          {data && data.map(g => (
            <GoalCard key={g.id} goal={g} owner={{ id: g.userId, name: 'User', username: 'user', avatarUrl: 'https://images.pexels.com/photos/28859511/pexels-photo-28859511.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', bio: '', tags: [], balanceBTC: 0, stats: { successRate: 0, goalsCreated: 0, btcStaked: 0, btcDonated: 0, completed: 0, failed: 0 }, followingIds: [] }} />
          ))}
        </div>
      )}
    </div>
  );
}