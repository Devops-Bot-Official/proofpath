import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useApp } from '@/contexts/AppContext';
import { createGoal, GoalInput } from '@/lib/api';
import { useNavigate } from 'react-router-dom';

export const CreateGoalModal = () => {
  const { openCreateGoal, setOpenCreateGoal, currentUser } = useApp();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState<number>(1);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Startup');
  const [description, setDescription] = useState('');
  const [proofType, setProofType] = useState('Text');
  const [stakeBTC, setStakeBTC] = useState<number>(0.0005);
  const [deadline, setDeadline] = useState<string>('');
  const [failureDestination, setFailureDestination] = useState('Open Source Fund');
  const [visibility, setVisibility] = useState<'PUBLIC' | 'PRIVATE'>('PUBLIC');
  const [loading, setLoading] = useState<boolean>(false);

  const canContinueStep1 = title.trim().length > 3 && description.trim().length > 10;
  const canContinueStep2 = stakeBTC > 0 && deadline.length > 0;

  const reset = () => {
    setStep(1);
    setTitle('');
    setCategory('Startup');
    setDescription('');
    setProofType('Text');
    setStakeBTC(0.0005);
    setDeadline('');
    setFailureDestination('Open Source Fund');
    setVisibility('PUBLIC');
  };

  const onCreate = async () => {
    if (!currentUser) return;
    const ts = deadline ? new Date(deadline).getTime() : Date.now() + 7 * 24 * 60 * 60 * 1000;
    const input: GoalInput = { title, category, description, proofType, stakeBTC, deadline: ts, visibility, failureDestination };
    try {
      setLoading(true);
      const goal = await createGoal(input);
      toast({ title: 'Goal created', description: 'Your BTC has been staked (simulated).' });
      setOpenCreateGoal(false);
      reset();
      navigate(`/goal/${goal.id}`);
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={openCreateGoal} onOpenChange={(v) => { setOpenCreateGoal(v); if (!v) reset(); }}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Create a Goal</DialogTitle>
          <DialogDescription>Bet Bitcoin on your own goals. All BTC values are simulated in this demo.</DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground">Step {step} of 3</div>
            <div className="text-xs">Available: <span className="text-orange-500 font-medium">{currentUser ? `${currentUser.balanceBTC.toFixed(4)} ₿` : '...'}</span></div>
          </div>
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Goal title</Label>
                <Input id="title" placeholder="e.g., Launch MVP in 30 days" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Startup">Startup</SelectItem>
                    <SelectItem value="Fitness">Fitness</SelectItem>
                    <SelectItem value="Learning">Learning</SelectItem>
                    <SelectItem value="Coding">Coding</SelectItem>
                    <SelectItem value="Open Source">Open Source</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Short description</Label>
                <Textarea id="description" placeholder="Describe your goal and success criteria" value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Proof type</Label>
                <Select value={proofType} onValueChange={(v) => setProofType(v)}>
                  <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Text">Text-based</SelectItem>
                    <SelectItem value="Link">Link-based</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="stake">Stake amount (BTC)</Label>
                <Input id="stake" type="number" step="0.0001" value={stakeBTC} onChange={(e) => setStakeBTC(parseFloat(e.target.value))} />
                <div className="text-xs text-muted-foreground">Stake must be ≤ your available balance.</div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="deadline">Deadline</Label>
                <Input id="deadline" type="datetime-local" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Failure destination</Label>
                <Select value={failureDestination} onValueChange={(v) => setFailureDestination(v)}>
                  <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Charity A">Charity A</SelectItem>
                    <SelectItem value="Charity B">Charity B</SelectItem>
                    <SelectItem value="Open Source Fund">Open Source Fund</SelectItem>
                    <SelectItem value="Anti-bet Pool">Anti-bet Pool</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-md border p-3">
                  <div className="text-sm font-medium mb-2">Summary</div>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div>Title: <span className="text-foreground">{title || '-'}</span></div>
                    <div>Category: <span className="text-foreground">{category}</span></div>
                    <div>Stake: <span className="text-orange-500">{stakeBTC} ₿</span></div>
                    <div>Deadline: <span className="text-foreground">{deadline ? new Date(deadline).toLocaleString() : '-'}</span></div>
                    <div>Failure: <span className="text-red-400">{failureDestination}</span></div>
                  </div>
                </div>
                <div className="rounded-md border p-3">
                  <div className="text-sm font-medium mb-2">Visibility</div>
                  <div className="flex gap-2">
                    <Button variant={visibility === 'PUBLIC' ? 'default' : 'outline'} onClick={() => setVisibility('PUBLIC')} className={visibility === 'PUBLIC' ? 'bg-teal-500 text-black hover:bg-teal-600' : ''}>Public</Button>
                    <Button variant={visibility === 'PRIVATE' ? 'default' : 'outline'} onClick={() => setVisibility('PRIVATE')} className={visibility === 'PRIVATE' ? 'bg-teal-500 text-black hover:bg-teal-600' : ''}>Private</Button>
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">Visibility is for demo only.</div>
                </div>
              </div>
            </div>
          )}
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={() => setOpenCreateGoal(false)}>Cancel</Button>
            <div className="flex items-center gap-2">
              {step > 1 && <Button variant="secondary" onClick={() => setStep(step - 1)}>Back</Button>}
              {step < 3 && <Button onClick={() => setStep(step + 1)} disabled={(step === 1 && !canContinueStep1) || (step === 2 && !canContinueStep2)}>Next</Button>}
              {step === 3 && <Button className="bg-orange-500 hover:bg-orange-600 text-black" onClick={onCreate} disabled={loading}>Create Goal</Button>}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
