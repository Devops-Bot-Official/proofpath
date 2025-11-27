import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getLeaderboard, LeaderboardEntry } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';

export default function Leaderboard() {
  const [range, setRange] = useState<'all' | '30' | '7'>('all');
  const { data, isLoading, error, refetch } = useQuery<LeaderboardEntry[]>({ queryKey: ['leaderboard', range], queryFn: () => getLeaderboard(range) });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Leaderboard</h1>
        <Select value={range} onValueChange={(v) => setRange(v as 'all' | '30' | '7')}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Time range" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All-time</SelectItem>
            <SelectItem value="30">Last 30 days</SelectItem>
            <SelectItem value="7">Last 7 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading && <Skeleton className="h-40 w-full" />}
      {error && <Card><CardContent className="pt-6 text-red-400">Error loading leaderboard.</CardContent></Card>}
      {data && (
        <Card>
          <CardHeader>
            <CardTitle>Top performers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.map(e => (
                <div key={e.userId} className="rounded-md border p-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">Rank #{e.rank}</div>
                    <div className="text-xs text-muted-foreground">Success Rate: <span className="text-teal-400 font-medium">{e.successRate}%</span></div>
                  </div>
                  <div className="text-xs">Goals: {e.goalsCompleted}/{e.totalGoals}</div>
                  <div className="text-xs">BTC staked: <span className="text-orange-500">{e.btcStaked} ₿</span></div>
                  <div className="text-xs">BTC donated: <span className="text-red-400">{e.btcDonated} ₿</span></div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
