import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getMyGoals, Goal, getCurrentUser, User } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { GoalCard } from '@/components/GoalCard';
import { useApp } from '@/contexts/AppContext';
import { ProgressUpdateModal } from '@/components/ProgressUpdateModal';

export default function MyGoals() {
  const { setOpenCreateGoal } = useApp();
  const { data: me } = useQuery<User>({ queryKey: ['me'], queryFn: getCurrentUser });
  const { data, isLoading, error, refetch } = useQuery<Goal[]>({ queryKey: ['my-goals'], queryFn: getMyGoals });
  const [updateGoalId, setUpdateGoalId] = useState<string | null>(null);

  const active = data?.filter(g => g.status === 'ACTIVE') || [];
  const completed = data?.filter(g => g.status === 'COMPLETED') || [];
  const failed = data?.filter(g => g.status === 'FAILED') || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Goals</h1>
          <p className="text-sm text-muted-foreground">Track your active, completed, and failed commitments.</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-black" onClick={() => setOpenCreateGoal(true)}>Create New Goal</Button>
      </div>

      {isLoading && (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (<Skeleton key={i} className="h-28 w-full" />))}
        </div>
      )}
      {error && (
        <Card><CardContent className="pt-6 text-red-400">Error loading goals. <Button variant="secondary" className="ml-2" onClick={() => refetch()}>Retry</Button></CardContent></Card>
      )}

      {data && (
        <Tabs defaultValue="active">
          <TabsList>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="failed">Failed</TabsTrigger>
          </TabsList>
          <TabsContent value="active" className="space-y-4 mt-4">
            {active.map(g => (
              <div key={g.id} className="space-y-2">
                <GoalCard goal={g} owner={me as User} />
                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => setUpdateGoalId(g.id)}>Update progress</Button>
                  <Button variant="secondary" asChild><a href={`/goal/${g.id}`}>View goal</a></Button>
                </div>
              </div>
            ))}
            {active.length === 0 && (
              <Card><CardHeader><CardTitle className="text-sm text-muted-foreground">No active goals. Create one!</CardTitle></CardHeader></Card>
            )}
          </TabsContent>
          <TabsContent value="completed" className="space-y-4 mt-4">
            {completed.map(g => (<GoalCard key={g.id} goal={g} owner={me as User} showActions={false} />))}
            {completed.length === 0 && <Card><CardHeader><CardTitle className="text-sm text-muted-foreground">No completed goals yet.</CardTitle></CardHeader></Card>}
          </TabsContent>
          <TabsContent value="failed" className="space-y-4 mt-4">
            {failed.map(g => (<GoalCard key={g.id} goal={g} owner={me as User} showActions={false} />))}
            {failed.length === 0 && <Card><CardHeader><CardTitle className="text-sm text-muted-foreground">No failed goals 🎯</CardTitle></CardHeader></Card>}
          </TabsContent>
        </Tabs>
      )}

      <ProgressUpdateModal goalId={updateGoalId || ''} open={!!updateGoalId} onOpenChange={(v) => !v && setUpdateGoalId(null)} onUpdated={() => refetch()} />
    </div>
  );
}
