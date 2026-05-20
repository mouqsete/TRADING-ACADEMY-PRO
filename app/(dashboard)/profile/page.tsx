import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { updateProfile, signOut } from './actions';
import { getDashboardStats } from '@/lib/data/dashboard';
import { getUserBadges } from '@/lib/data/badges';
import {
  User,
  Award,
  BookOpen,
  BrainCircuit,
  Dumbbell,
  BookMarked,
  ClipboardList,
  Calendar,
  Flame,
  LogOut,
  Mail,
  TrendingUp,
} from 'lucide-react';

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const stats = await getDashboardStats(user.id);
  const badges = await getUserBadges(user.id);

  const initials = stats.profile.full_name
    ? stats.profile.full_name.split(' ').map((n: string) => n[0]).join('').toUpperCase()
    : user.email?.slice(0, 2).toUpperCase() || 'U';

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Profil</h1>
        <p className="text-muted-foreground">Gère ton compte et consulte tes progrès</p>
      </div>

      <Card className="gradient-card">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="text-2xl gradient-primary text-white">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-xl font-semibold">{stats.profile.full_name || 'Utilisateur'}</h2>
              <div className="flex items-center gap-2 mt-1 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="text-sm">{user.email}</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="secondary" className="capitalize">
                  {stats.profile.level === 'beginner'
                    ? 'Débutant'
                    : stats.profile.level === 'intermediate'
                    ? 'Intermédiaire'
                    : stats.profile.level === 'advanced'
                    ? 'Avancé'
                    : stats.profile.level}
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <Flame className="h-3 w-3 text-orange-500" />
                  {stats.profile.streak_days} jours de suite
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="gradient-card">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              Informations personnelles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form action={updateProfile} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="full_name">Nom complet</Label>
                <Input
                  id="full_name"
                  name="full_name"
                  defaultValue={stats.profile.full_name || ''}
                  placeholder="Ton nom"
                />
              </div>
              <Button type="submit" size="sm">
                Mettre à jour
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="gradient-card">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Statistiques
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <BookOpen className="h-4 w-4" />
                Leçons terminées
              </span>
              <span className="font-semibold">
                {stats.lessonsCompleted} / {stats.totalLessons}
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <BrainCircuit className="h-4 w-4" />
                Quiz réussis
              </span>
              <span className="font-semibold">
                {stats.quizzesPassed} / {stats.totalQuizzes}
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <Dumbbell className="h-4 w-4" />
                Score moyen
              </span>
              <span className="font-semibold">{stats.averageScore}%</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <BookMarked className="h-4 w-4" />
                Entrées journal
              </span>
              <span className="font-semibold">—</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <ClipboardList className="h-4 w-4" />
                Plans de trade
              </span>
              <span className="font-semibold">—</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                Membre depuis
              </span>
              <span className="font-semibold">
                {new Date(stats.profile.created_at).toLocaleDateString('fr-FR')}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="gradient-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Award className="h-4 w-4 text-primary" />
            Badges ({badges.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {badges.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Tu n&apos;as pas encore de badge. Continue à apprendre pour en débloquer !
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {badges.map((ub) => (
                <div
                  key={ub.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border"
                >
                  <div
                    className="h-10 w-10 rounded-full flex items-center justify-center text-lg"
                    style={{ backgroundColor: ub.badge?.color || '#3b82f6' }}
                  >
                    <Award className="h-5 w-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{ub.badge?.title}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {new Date(ub.earned_at).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <form action={signOut}>
        <Button type="submit" variant="destructive" className="w-full gap-2">
          <LogOut className="h-4 w-4" />
          Se déconnecter
        </Button>
      </form>
    </div>
  );
}
