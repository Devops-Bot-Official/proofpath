import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getCircleById, Circle } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';

export default function CircleDetail() {
  const { id } = useParams();
  const { data, isLoading, error } = useQuery<Circle>({ queryKey: ['circle', id], queryFn: () => getCircleById(id || '') });

  return (
    <div className="space-y-6">
      {isLoading && <Skeleton className="h-24 w-full" />}
      {error && <Card><CardContent className="pt-6 text-red-400">Error loading circle.</CardContent></Card>}
      {data && (
        <>
          <div>
            <h1 className="text-2xl font-bold">{data.name}</h1>
            <p className="text-sm text-muted-foreground">{data.description}</p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Progress Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-muted-foreground">Overall progress</span>
                <span className="text-teal-400 font-medium">{data.progress}%</span>
              </div>
              <Progress value={data.progress} className="h-2" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Participants</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                {data.participants.map((p, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span>User {p.userId}</span>
                    {p.goalId && <Link to={`/goal/${p.goalId}`} className="text-teal-400 hover:underline">View goal</Link>}
                  </div>
                ))}
              </div>
              <div className="text-xs text-muted-foreground mt-3">Rules: {data.rules}</div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
