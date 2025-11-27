import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { daysLeft, Goal, User, cheerGoal } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

interface GoalCardProps {
  goal: Goal;
  owner: User;
  showActions?: boolean;
}

export const GoalCard = ({ goal, owner, showActions = true }: GoalCardProps) => {
  const { toast } = useToast();
  const left = daysLeft(goal.deadline);
  const stakeLabel = `${goal.stakeBTC} ₿`;

  const onCheer = async () => {
    try {
      await cheerGoal(goal.id);
      toast({ title: 'Cheered!', description: 'You supported this goal.' });
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'destructive' });
    }
  };

  return (
    <motion.div whileHover={{ scale: 1.01 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }}>
      <Card className="overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={owner.avatarUrl} alt={owner.name} />
              <AvatarFallback>{owner.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg">{goal.title}</CardTitle>
              <div className="text-xs text-muted-foreground">by <Link to={`/profile/${owner.id}`} className="hover:underline">{owner.name}</Link></div>
            </div>
          </div>
          <Badge variant="outline" className={goal.status === 'ACTIVE' ? 'text-teal-400 border-teal-400/50' : goal.status === 'COMPLETED' ? 'text-green-400 border-green-400/50' : 'text-red-400 border-red-400/50'}>
            {goal.status === 'ACTIVE' ? 'Active' : goal.status === 'COMPLETED' ? 'Completed' : 'Failed'}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">{goal.description}</p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Badge className="bg-orange-500 text-black">Stake: {stakeLabel}</Badge>
            <Badge variant="outline" className="text-blue-400 border-blue-400/40">{goal.category}</Badge>
            <Badge variant="outline" className="text-muted-foreground">{left} days left</Badge>
          </div>
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-muted-foreground">Progress</span>
              <span className="text-teal-400 font-medium">{goal.progress}%</span>
            </div>
            <Progress value={goal.progress} className="h-2" />
          </div>
          {goal.status === 'COMPLETED' && (
            <div className="text-xs text-teal-400">Completed ✅ {goal.outcome?.successReturnedBTC} ₿ returned.</div>
          )}
          {goal.status === 'FAILED' && (
            <div className="text-xs text-red-400">Failed ❌ {goal.outcome?.failureDonatedBTC} ₿ donated to {goal.outcome?.failureDestination}.</div>
          )}
        </CardContent>
        {showActions && (
          <CardFooter className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground">Supporters: {goal.supporters} · Skeptics: {goal.skeptics} · Cheers: {goal.cheerCount}</div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" onClick={onCheer}>Cheer</Button>
              <Button asChild className="bg-orange-500 hover:bg-orange-600 text-black">
                <Link to={`/goal/${goal.id}`}>View goal</Link>
              </Button>
            </div>
          </CardFooter>
        )}
      </Card>
    </motion.div>
  );
};
