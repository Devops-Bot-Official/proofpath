import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCurrentUser, updateProfile } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useApp } from '@/contexts/AppContext';

export default function Settings() {
  const { data: me, refetch } = useQuery({ queryKey: ['me'], queryFn: getCurrentUser });
  const { toast } = useToast();
  const { addDemoFunds } = useApp();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [defaultCategory, setDefaultCategory] = useState('Startup');
  const [defaultFailure, setDefaultFailure] = useState('Open Source Fund');
  const [notifyDeadline, setNotifyDeadline] = useState(true);
  const [notifyComments, setNotifyComments] = useState(true);

  useEffect(() => {
    if (me) {
      setName(me.name);
      setUsername(me.username);
      setBio(me.bio || '');
      setDefaultCategory(me.preferences?.defaultCategory || 'Startup');
      setDefaultFailure(me.preferences?.defaultFailureDestination || 'Open Source Fund');
      setNotifyDeadline(!!me.preferences?.notifyDeadline);
      setNotifyComments(!!me.preferences?.notifyComments);
    }
  }, [me]);

  const save = async () => {
    try {
      await updateProfile(me?.id || '', {
        name,
        username,
        bio,
        preferences: {
          defaultCategory,
          defaultFailureDestination: defaultFailure,
          notifyDeadline,
          notifyComments,
        },
      });
      toast({ title: 'Settings saved' });
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'destructive' });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      <Card>
        <CardHeader><CardTitle>Basic info</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Username</Label>
            <Input value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div className="md:col-span-2 space-y-2">
            <Label>Bio</Label>
            <Textarea value={bio} onChange={(e) => setBio(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Preferences</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Default goal category</Label>
            <Select value={defaultCategory} onValueChange={setDefaultCategory}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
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
            <Label>Default failure destination</Label>
            <Select value={defaultFailure} onValueChange={setDefaultFailure}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Charity A">Charity A</SelectItem>
                <SelectItem value="Charity B">Charity B</SelectItem>
                <SelectItem value="Open Source Fund">Open Source Fund</SelectItem>
                <SelectItem value="Anti-bet Pool">Anti-bet Pool</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between border rounded-md p-3">
            <div>
              <div className="text-sm font-medium">Notify before deadline</div>
              <div className="text-xs text-muted-foreground">Get notified 3 days before your goal ends.</div>
            </div>
            <Switch checked={notifyDeadline} onCheckedChange={setNotifyDeadline} />
          </div>
          <div className="flex items-center justify-between border rounded-md p-3">
            <div>
              <div className="text-sm font-medium">Notify on comments</div>
              <div className="text-xs text-muted-foreground">When someone comments on your goal.</div>
            </div>
            <Switch checked={notifyComments} onCheckedChange={setNotifyComments} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>BTC Demo Controls</CardTitle></CardHeader>
        <CardContent className="flex items-center justify-between">
          <div className="text-sm">Available BTC: <span className="text-orange-500 font-medium">{me ? `${me.balanceBTC.toFixed(4)} ₿` : '...'}</span></div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-black" onClick={() => addDemoFunds(0.001)}>Add demo funds (+0.001 ₿)</Button>
        </CardContent>
      </Card>

      <div className="flex items-center justify-end">
        <Button onClick={save}>Save changes</Button>
      </div>
    </div>
  );
}
