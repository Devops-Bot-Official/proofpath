import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useApp } from '@/contexts/AppContext';
import { Coins, Rocket, Trophy, Users, ListOrdered } from 'lucide-react';
import { motion } from 'framer-motion';

export const Navbar = () => {
  const { currentUser, setOpenCreateGoal } = useApp();
  const navigate = useNavigate();
  const [active, setActive] = useState<string>('/feed');

  useEffect(() => {
    setActive(window.location.pathname);
  }, []);

  return (
    <div className="sticky top-0 z-50 border-b border-border/50 backdrop-blur bg-background/80">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2">
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="font-bold text-xl">
              <span className="text-orange-500">Proof</span><span className="text-teal-400">Path</span>
            </motion.div>
          </Link>
          <nav className="hidden md:flex items-center gap-2 text-sm">
            <NavLink to="/feed" className={({ isActive }) => (isActive ? 'text-orange-500 font-medium' : 'text-muted-foreground hover:text-foreground')}>Feed</NavLink>
            <NavLink to="/my-goals" className={({ isActive }) => (isActive ? 'text-orange-500 font-medium' : 'text-muted-foreground hover:text-foreground')}>My Goals</NavLink>
            <NavLink to="/circles" className={({ isActive }) => (isActive ? 'text-orange-500 font-medium' : 'text-muted-foreground hover:text-foreground')}>Circles</NavLink>
            <NavLink to="/leaderboard" className={({ isActive }) => (isActive ? 'text-orange-500 font-medium' : 'text-muted-foreground hover:text-foreground')}>Leaderboard</NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
            <Coins className="w-4 h-4 text-orange-500" />
            <span>{currentUser ? `${currentUser.balanceBTC.toFixed(4)} ₿` : '...'} Balance</span>
          </div>
          <Button variant="default" className="bg-orange-500 hover:bg-orange-600 text-black" onClick={() => setOpenCreateGoal(true)}>
            <Rocket className="w-4 h-4 mr-2" /> Create Goal
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="cursor-pointer">
                <AvatarImage src={currentUser?.avatarUrl} alt="User" />
                <AvatarFallback>PP</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[180px]">
              <DropdownMenuLabel>{currentUser ? currentUser.name : 'Loading...'}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate(`/profile/${currentUser?.id || ''}`)}>
                <Users className="w-4 h-4 mr-2" /> Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/settings')}>
                <ListOrdered className="w-4 h-4 mr-2" /> Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/leaderboard')}>
                <Trophy className="w-4 h-4 mr-2" /> Leaderboard
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};
