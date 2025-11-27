import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Index() {
  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-xl border">
        <img src="https://images.pexels.com/photos/14097222/pexels-photo-14097222.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="bitcoin neon orange dark gradient abstract path lines technology modern professional high quality - Photo by Marcin Jozwiak" className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="relative p-10 md:p-16">
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-5xl font-bold">
            Bet Bitcoin on your goals, not on charts.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-4 text-muted-foreground max-w-2xl">
            Lock simulated BTC against your personal goals. Ship, learn, and focus with real accountability. If you succeed, you reclaim it. If you fail, it goes to a cause.
          </motion.p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild className="bg-orange-500 hover:bg-orange-600 text-black">
              <Link to="/feed">Enter app</Link>
            </Button>
            <a href="#how" className="text-sm text-teal-400 hover:underline">See how it works</a>
          </div>
          <Badge className="mt-4 bg-zinc-800 text-xs">Demo mode: all BTC values are simulated.</Badge>
        </div>
      </section>

      <section id="how" className="space-y-6">
        <h2 className="text-2xl font-bold">How it works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>1. Set a goal & lock BTC</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Choose a clear goal and stake a simulated BTC amount to keep yourself accountable.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>2. Do the work & log progress</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Track updates on a timeline. Share progress and get cheers from the community.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>3. Succeed or donate</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              If you succeed, you reclaim your BTC. If not, it’s donated to a pool or charity.
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Use cases</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="overflow-hidden">
            <img src="https://images.pexels.com/photos/4069291/pexels-photo-4069291.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="startup founder coding late night laptop modern office candid professional - Photo by cottonbro studio" className="h-40 w-full object-cover" />
            <CardHeader>
              <CardTitle>Founders shipping MVPs</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Stake 0.001 ₿ to launch your MVP within 30 days. Motivation with consequences.
            </CardContent>
          </Card>
          <Card className="overflow-hidden">
            <img src="https://images.pexels.com/photos/34803972/pexels-photo-34803972.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="developer coding laptop dark room neon keyboard authentic professional high quality - Photo by Daniil Komov" className="h-40 w-full object-cover" />
            <CardHeader>
              <CardTitle>Developers doing 100 days of code</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Commit to daily coding. Log progress and prove your streak.
            </CardContent>
          </Card>
          <Card className="overflow-hidden">
            <img src="https://images.pexels.com/photos/8085257/pexels-photo-8085257.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="student studying laptop notes library night focused authentic professional - Photo by Ron Lach" className="h-40 w-full object-cover" />
            <CardHeader>
              <CardTitle>Students studying consistently</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Put BTC on the line to keep a study schedule and reach your targets.
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}