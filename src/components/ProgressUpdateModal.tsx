import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { logProgress } from '@/lib/api';

interface ProgressUpdateModalProps {
  goalId: string;
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onUpdated?: () => void;
}

export const ProgressUpdateModal = ({ goalId, open, onOpenChange, onUpdated }: ProgressUpdateModalProps) => {
  const { toast } = useToast();
  const [note, setNote] = useState('');
  const [progress, setProgress] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const submit = async () => {
    try {
      setLoading(true);
      await logProgress(goalId, note, progress);
      toast({ title: 'Progress updated', description: 'Nice work – keep going!' });
      onOpenChange(false);
      onUpdated && onUpdated();
      setNote('');
      setProgress(0);
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update progress</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Note</Label>
            <Textarea placeholder="What did you accomplish?" value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Progress (%)</Label>
            <Input type="number" min={0} max={100} value={progress} onChange={(e) => setProgress(parseInt(e.target.value))} />
          </div>
          <div className="flex items-center justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={submit} disabled={loading || note.trim().length < 3}>Save</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
