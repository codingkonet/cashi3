import { useState } from 'react';
import { useApp } from '@/lib/context';
import { AppLayout } from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { User, Globe, DollarSign, Trash2, Save, RefreshCw, Eye, EyeOff, Users, ShieldCheck, Mail } from 'lucide-react';
import { CURRENCIES } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

const LOCALES = [
  { code: 'en-US', name: 'English (US)' },
  { code: 'en-GB', name: 'English (UK)' },
  { code: 'de-DE', name: 'German' },
  { code: 'fr-FR', name: 'French' },
  { code: 'es-ES', name: 'Spanish' },
  { code: 'pt-BR', name: 'Portuguese (Brazil)' },
  { code: 'ja-JP', name: 'Japanese' },
  { code: 'zh-CN', name: 'Chinese (Simplified)' },
];

export default function Settings() {
  const { user, updateUser, exchangeRates, loadDemoData, users, toggleUserPlan } = useApp();
  const { toast } = useToast();
  
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [baseCurrency, setBaseCurrency] = useState(user?.baseCurrency || 'USD');
  const [locale, setLocale] = useState(user?.locale || 'en-US');
  const [adCode, setAdCode] = useState(user?.adCode || '');
  const [openaiKey, setOpenaiKey] = useState(user?.openaiKey || '');
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleTogglePlan = (userId: string, userName: string) => {
    toggleUserPlan(userId);
    toast({ title: "Plan Updated", description: `${userName} has been updated.` });
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 500));
    updateUser({ name, email });
    setSaving(false);
    toast({ title: 'Profile updated' });
  };

  const handleSavePreferences = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 500));
    updateUser({ baseCurrency, locale });
    setSaving(false);
    toast({ title: 'Preferences saved' });
  };

  const handleLoadDemo = () => {
    loadDemoData();
    toast({ title: 'Demo data loaded', description: 'Sample transactions have been added' });
  };

  const handleResetData = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl pb-10">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account and preferences
          </p>
        </div>

        {user?.email === 'dev@koinclick.com' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  Owner Controls
                </CardTitle>
                <CardDescription>
                  Manage global settings and AI
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-card">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      {user?.adsEnabled !== false ? <Eye className="w-5 h-5 text-primary" /> : <EyeOff className="w-5 h-5 text-primary" />}
                    </div>
                    <div>
                      <p className="font-medium text-sm">Interface Ads</p>
                      <p className="text-[10px] text-muted-foreground">
                        {user?.adsEnabled !== false ? 'Showing ads' : 'Ads hidden'}
                      </p>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    variant={user?.adsEnabled !== false ? "outline" : "default"}
                    onClick={() => { 
                      updateUser({ adsEnabled: user?.adsEnabled === false }); 
                      toast({ title: user?.adsEnabled === false ? 'Ads enabled' : 'Ads hidden' }); 
                    }}
                  >
                    {user?.adsEnabled !== false ? 'Hide' : 'Show'}
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ad Snippet (HTML)</Label>
                  <textarea
                    className="flex min-h-[60px] w-full rounded-md border border-input bg-card px-3 py-2 text-xs font-mono ring-offset-background focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                    placeholder="Paste ad code here..."
                    value={adCode}
                    onChange={(e) => setAdCode(e.target.value)}
                  />
                </div>

                <div className="space-y-2 pt-2 border-t border-border/50">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <Sparkles className="w-3 h-3 text-primary" />
                    ChatGPT API Key
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      type="password"
                      className="h-8 text-xs font-mono"
                      placeholder="sk-..."
                      value={openaiKey}
                      onChange={(e) => setOpenaiKey(e.target.value)}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground">Used for AI financial insights and analysis</p>
                </div>

                <Button 
                  size="sm" 
                  className="w-full"
                  onClick={() => {
                    updateUser({ adCode, openaiKey });
                    toast({ title: 'Owner settings updated' });
                  }}
                >
                  Save Owner Settings
                </Button>
              </CardContent>
            </Card>

            <Card className="border-purple-500/20 bg-purple-500/5">
              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  User Management
                </CardTitle>
                <CardDescription>
                  Control user plans and access
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {(users || []).map((u) => (
                    <div key={u.id} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold uppercase">
                          {(u.name || u.email || '?').charAt(0)}
                        </div>
                        <div className="overflow-hidden">
                          <p className="text-xs font-medium truncate">{u.name || 'Anonymous'}</p>
                          <div className="flex items-center gap-2">
                            <Badge variant={u.plan === 'premium' ? "default" : "outline"} className="text-[10px] h-4 px-1">
                              {u.plan}
                            </Badge>
                            <span className="text-[10px] text-muted-foreground truncate">{u.email}</span>
                          </div>
                        </div>
                      </div>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="h-8 w-8 text-primary"
                        onClick={() => handleTogglePlan(u.id, u.name || u.email)}
                      >
                        <RefreshCw className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                  {(!users || users.length === 0) && (
                    <p className="text-xs text-center text-muted-foreground py-4">No registered users found.</p>
                  )}
                </div>
                <div className="mt-4 pt-4 border-t border-border/50">
                  <div className="flex justify-between items-center text-[10px] text-muted-foreground">
                    <span>Total Users: {users?.length || 0}</span>
                    <span>Premium: {users?.filter(u => u.plan === 'premium').length || 0}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Profile
              </CardTitle>
              <CardDescription>
                Your personal information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <Button onClick={handleSaveProfile} disabled={saving} className="gap-2">
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Profile'}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-primary" />
                Preferences
              </CardTitle>
              <CardDescription>
                Currency and regional settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Base Currency</Label>
                <Select value={baseCurrency} onValueChange={setBaseCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CURRENCIES.map(c => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.symbol} {c.code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Locale</Label>
                <Select value={locale} onValueChange={setLocale}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {LOCALES.map(l => (
                      <SelectItem key={l.code} value={l.code}>{l.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleSavePreferences} disabled={saving} className="gap-2">
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Preferences'}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-display">Plan & Billing</CardTitle>
              <CardDescription>
                Manage your subscription
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-muted/30">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium capitalize">{user?.plan || 'free'} Plan</p>
                    <p className="text-xs text-muted-foreground">
                      {user?.plan === 'premium' ? 'Unlimited access' : 'Basic features'}
                    </p>
                  </div>
                </div>
                {user?.plan !== 'premium' && (
                  <Button size="sm" asChild>
                    <a href="mailto:hello@ouaglabs.com?subject=Upgrade">
                      Upgrade
                    </a>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-display">Data Management</CardTitle>
              <CardDescription>
                Maintenance and recovery
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" onClick={handleLoadDemo} className="w-full gap-2 text-xs">
                <RefreshCw className="w-3 h-3" />
                Load Demo Data
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowResetDialog(true)} 
                className="w-full gap-2 text-xs text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="w-3 h-3" />
                Reset Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset All Data?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. All transactions and settings will be lost.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleResetData} className="bg-destructive text-destructive-foreground">
              Reset
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppLayout>
  );
}