import { useQuery } from '@tanstack/react-query';
import { getCircles, Circle, joinCircle } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export default function Circles() {
  const { data, isLoading, error, refetch } = useQuery<Circle[]>({ queryKey: ['circles'], queryFn: getCircles });
  const { toast } = useToast();
  const navigate = useNavigate();

  const onJoin = async (id: string) => {
    try {
      await joinCircle(id);
      toast({ title: 'Joined circle', description: 'Welcome to the challenge!' });
      refetch();
      navigate(`/circles/${id}`);
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'destructive' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Circles</h1>
        <p className="text-sm text-muted-foreground">Join group challenges with shared stakes.</p>
      </div>
      {isLoading && (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (<Skeleton key={i} className="h-24 w-full" />))}
        </div>
      )}
      {error && (
        <Card><CardContent className="pt-6 text-red-400">Error loading circles. <Button variant="secondary" className="ml-2" onClick={() => refetch()}>Retry</Button></CardContent></Card>
      )}
      {data && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {data.map(c => (
            <Card key={c.id}>
              <CardHeader>
                <CardTitle className="text-lg">{c.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="text-muted-foreground">{c.description}</div>
                <div>Status: <span className={c.status === 'ACTIVE' ? 'text-teal-400' : c.status === 'UPCOMING' ? 'text-blue-400' : 'text-muted-foreground'}>{c.status}</span></div>
                <div>Participants: {c.participants.length}</div>
                <div>Total stake: <span className="text-orange-500">{c.poolBTC} ₿ (simulated)</span></div>
                <div>Deadline: {new Date(c.deadline).toLocaleString()}</div>
                <div className="flex gap-2 pt-2">
                  <Button asChild variant="secondary"><Link to={`/circles/${c.id}`}>View circle</Link></Button>
                  <Button onClick={() => onJoin(c.id)} className="bg-orange-500 hover:bg-orange-600 text-black">Join</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
