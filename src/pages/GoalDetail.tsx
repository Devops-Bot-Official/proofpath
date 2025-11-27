import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getGoalById, Goal, getCurrentUser, User, daysLeft, updateGoal } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ProgressUpdateModal } from '@/components/ProgressUpdateModal';
import { ConfidenceBar } from '@/components/ConfidenceBar';
import { CommentThread } from '@/components/CommentThread';
import { useToast } from '@/hooks/use-toast';

export default function GoalDetail() {
  const { id } = useParams();
  const { data: goal, isLoading, error, refetch } = useQuery<Goal>({ queryKey: ['goal', id], queryFn: () => getGoalById(id || '') });
  const { data: me } = useQuery<User>({ queryKey: ['me'], queryFn: getCurrentUser });
  const { toast } = useToast();
  const [updateOpen, setUpdateOpen] = useState<boolean>(false);

  const isOwner = goal && me && goal.userId === me.id;
  const left = goal ? daysLeft(goal.deadline) : 0;

  const usersMap = useMemo<Record<string, User>>(() => {
    const map: Record<string, User> = {};
    if (me) map[me.id] = me;
    return map;
  }, [me]);

  const markFailed = async () => {
    if (!goal) return;
    try {
      await updateGoal(goal.id, { status: 'FAILED' });
      toast({ title: 'Marked as failed', description: 'BTC donated (simulated).' });
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'destructive' });
    }
  };

  return (
    <div className="space-y-6">
      {isLoading && <Card><CardContent className="pt-6">Loading...</CardContent></Card>}
      {error && <Card><CardContent className="pt-6 text-red-400">Error loading goal.</CardContent></Card>}
      {goal && (
        <>
          <Card>
            <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src="https://images.pexels.com/photos/7988747/pexels-photo-7988747.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Creator" />
                  <AvatarFallback>PP</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-xl">{goal.title}</CardTitle>
                  <div className="text-xs text-muted-foreground">Category: {goal.category} · Visibility: {goal.visibility}</div>
                </div>
              </div>
              <Badge variant="outline" className={goal.status === 'ACTIVE' ? 'text-teal-400 border-teal-400/50' : goal.status === 'COMPLETED' ? 'text-green-400 border-green-400/50' : 'text-red-400 border-red-400/50'}>
                {goal.status === 'ACTIVE' ? 'Active' : goal.status === 'COMPLETED' ? 'Completed' : 'Failed'}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-md border p-3">
                  <div className="text-sm">Stake: <span className="text-orange-500 font-medium">{goal.stakeBTC} ₿</span></div>
                  <div className="text-sm">Deadline: <span className="text-foreground">{new Date(goal.deadline).toLocaleString()} ({left} days left)</span></div>
                  <div className="text-sm">Status: <span className="text-teal-400">{goal.progress >= 60 ? 'On track' : 'At risk'}</span></div>
                </div>
                <div className="rounded-md border p-3">
                  <div className="text-sm font-medium">Overview</div>
                  <div className="text-xs text-muted-foreground">{goal.description}</div>
                </div>
                <div className="rounded-md border p-3">
                  <div className="text-sm font-medium">Stake & Outcome</div>
                  <div className="text-xs text-muted-foreground space-y-1 mt-1">
                    <div>Success: Returned to your balance.</div>
                    <div>Failure: Transferred to {goal.outcome?.failureDestination || 'pool'} (mock).</div>
                    <div className="text-[11px]">All BTC amounts are simulated in this demo.</div>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="text-teal-400 font-medium">{goal.progress}%</span>
                </div>
                <Progress value={goal.progress} className="h-2" />
              </div>
              {isOwner && goal.status === 'ACTIVE' && (
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => setUpdateOpen(true)}>Add progress update</Button>
                  <Button variant="outline" className="text-red-400 border-red-400/40" onClick={markFailed}>Mark failed</Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Progress Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {goal.progressUpdates.map(u => (
                  <div key={u.id} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-teal-500 mt-2" />
                    <div>
                      <div className="text-xs text-muted-foreground">{new Date(u.date).toLocaleString()} · {u.progress}%</div>
                      <div className="text-sm">{u.note}</div>
                    </div>
                  </div>
                ))}
                {goal.progressUpdates.length === 0 && <div className="text-sm text-muted-foreground">No updates yet.</div>}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Supporters & Skeptics</CardTitle>
            </CardHeader>
            <CardContent>
              <ConfidenceBar supporters={goal.supporters} skeptics={goal.skeptics} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Discussion</CardTitle>
            </CardHeader>
            <CardContent>
              <CommentThread goal={goal} users={usersMap} onNewComment={() => refetch()} />
            </CardContent>
          </Card>

          <ProgressUpdateModal goalId={goal.id} open={updateOpen} onOpenChange={setUpdateOpen} onUpdated={() => refetch()} />
        </>
      )}
    </div>
  );
}