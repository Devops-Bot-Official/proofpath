import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { addComment, Comment, Goal, User } from '@/lib/api';
import { useApp } from '@/contexts/AppContext';

interface CommentThreadProps {
  goal: Goal;
  users: Record<string, User>;
  onNewComment?: (c: Comment) => void;
}

export const CommentThread = ({ goal, users, onNewComment }: CommentThreadProps) => {
  const { currentUser } = useApp();
  const { toast } = useToast();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const post = async () => {
    if (!currentUser) return;
    if (message.trim().length < 2) return;
    try {
      setLoading(true);
      const c = await addComment(goal.id, currentUser.id, message);
      onNewComment && onNewComment(c);
      setMessage('');
      toast({ title: 'Comment posted' });
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {goal.comments.map(c => {
          const u = users[c.userId];
          return (
            <div key={c.id} className="flex items-start gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={u?.avatarUrl} alt={u?.name} />
                <AvatarFallback>{u?.name ? u.name.slice(0, 2).toUpperCase() : 'U'}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="text-xs text-muted-foreground">{u?.name || 'User'} · {new Date(c.date).toLocaleString()}</div>
                <div className="text-sm">{c.message}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-2">
        <Input placeholder="Write a comment" value={message} onChange={(e) => setMessage(e.target.value)} />
        <Button onClick={post} disabled={loading || !currentUser}>Post</Button>
      </div>
    </div>
  );
};
