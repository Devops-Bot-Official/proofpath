import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getProfile, toggleFollow } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function Profile() {
  const { id } = useParams();
  const { data, isLoading, error, refetch } = useQuery({ queryKey: ['profile', id], queryFn: () => getProfile(id || '') });
  const { toast } = useToast();

  const follow = async () => {
    try {
      await toggleFollow(id || '');
      toast({ title: 'Follow toggled' });
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'destructive' });
    }
  };

  return (
    <div className="space-y-6">
      {isLoading && <Skeleton className="h-24 w-full" />}
      {error && <Card><CardContent className="pt-6 text-red-400">Error loading profile.</CardContent></Card>}
      {data && (
        <>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">{data.user.name}</h1>
              <p className="text-sm text-muted-foreground">@{data.user.username} · {data.user.tags.join(', ')}</p>
              <p className="text-sm text-muted-foreground mt-2">{data.user.bio}</p>
            </div>
            <Button onClick={follow} className="bg-teal-500 hover:bg-teal-600 text-black">Follow</Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Stats</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="rounded-md border p-3">Goals created <div className="text-2xl font-bold">{data.user.stats.goalsCreated}</div></div>
              <div className="rounded-md border p-3">Success rate <div className="text-2xl font-bold text-teal-400">{data.user.stats.successRate}%</div></div>
              <div className="rounded-md border p-3">BTC staked <div className="text-2xl font-bold text-orange-500">{data.user.stats.btcStaked} ₿</div></div>
              <div className="rounded-md border p-3">BTC donated <div className="text-2xl font-bold text-red-400">{data.user.stats.btcDonated} ₿</div></div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Active Goals</CardTitle></CardHeader>
            <CardContent>
              {data.goals.active.length === 0 ? <div className="text-sm text-muted-foreground">No active goals.</div> : (
                <div className="space-y-2">
                  {data.goals.active.map(g => (
                    <div key={g.id} className="flex items-center justify-between rounded-md border p-3">
                      <div>
                        <div className="text-sm font-medium">{g.title}</div>
                        <div className="text-xs text-muted-foreground">Stake {g.stakeBTC} ₿ · {g.progress}%</div>
                      </div>
                      <a className="text-teal-400 text-sm hover:underline" href={`/goal/${g.id}`}>View</a>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Completed Goals</CardTitle></CardHeader>
            <CardContent>
              {data.goals.completed.length === 0 ? <div className="text-sm text-muted-foreground">No completed goals.</div> : (
                <div className="space-y-2">
                  {data.goals.completed.map(g => (
                    <div key={g.id} className="flex items-center justify-between rounded-md border p-3">
                      <div>
                        <div className="text-sm font-medium">{g.title}</div>
                        <div className="text-xs text-muted-foreground">Returned {g.outcome?.successReturnedBTC} ₿</div>
                      </div>
                      <a className="text-teal-400 text-sm hover:underline" href={`/goal/${g.id}`}>View</a>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Failed Goals</CardTitle></CardHeader>
            <CardContent>
              {data.goals.failed.length === 0 ? <div className="text-sm text-muted-foreground">No failed goals.</div> : (
                <div className="space-y-2">
                  {data.goals.failed.map(g => (
                    <div key={g.id} className="flex items-center justify-between rounded-md border p-3">
                      <div>
                        <div className="text-sm font-medium">{g.title}</div>
                        <div className="text-xs text-muted-foreground">Donated {g.outcome?.failureDonatedBTC} ₿ to {g.outcome?.failureDestination}</div>
                      </div>
                      <a className="text-teal-400 text-sm hover:underline" href={`/goal/${g.id}`}>View</a>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
