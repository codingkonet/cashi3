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
import { User, Globe, DollarSign, Trash2, Save, RefreshCw, Eye, EyeOff } from 'lucide-react';
import { CURRENCIES } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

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
  const { user, updateUser, exchangeRates, loadDemoData } = useApp();
  const { toast } = useToast();
  
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [baseCurrency, setBaseCurrency] = useState(user?.baseCurrency || 'USD');
  const [locale, setLocale] = useState(user?.locale || 'en-US');
  const [adCode, setAdCode] = useState(user?.adCode || '');
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [saving, setSaving] = useState(false);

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
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account and preferences
          </p>
        </div>

        {user?.email === 'ouagrani.me@gmail.com' && (
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary" />
                Owner Ad Controls
              </CardTitle>
              <CardDescription>
                Toggle global advertisements for your specific account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-card">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    {user?.adsEnabled !== false ? <Eye className="w-5 h-5 text-primary" /> : <EyeOff className="w-5 h-5 text-primary" />}
                  </div>
                  <div>
                    <p className="font-medium">Interface Advertisements</p>
                    <p className="text-xs text-muted-foreground">
                      {user?.adsEnabled !== false ? 'Currently showing ads' : 'Ads are hidden for your view'}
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
                  {user?.adsEnabled !== false ? 'Hide Ads' : 'Show Ads'}
                </Button>
              </div>

              <div className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label>Global Ad Snippet (HTML/Script)</Label>
                  <textarea
                    className="flex min-h-[100px] w-full rounded-md border border-input bg-card px-3 py-2 text-sm font-mono ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Paste your ad code here..."
                    value={adCode}
                    onChange={(e) => setAdCode(e.target.value)}
                  />
                  <p className="text-[10px] text-muted-foreground">
                    This code will be rendered for all free plan users.
                  </p>
                </div>
                <Button 
                  size="sm" 
                  className="w-full"
                  onClick={() => {
                    updateUser({ adCode });
                    toast({ title: 'Ad code saved successfully' });
                  }}
                >
                  Save Ad Code
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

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
                data-testid="input-settings-name"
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
                data-testid="input-settings-email"
              />
            </div>
            <Button onClick={handleSaveProfile} disabled={saving} className="gap-2" data-testid="button-save-profile">
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Profile'}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-primary" />
              Currency & Locale
            </CardTitle>
            <CardDescription>
              Set your base currency and regional preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Base Currency</Label>
              <Select value={baseCurrency} onValueChange={setBaseCurrency}>
                <SelectTrigger data-testid="select-base-currency">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map(c => (
                    <SelectItem key={c.code} value={c.code}>
                      {c.symbol} {c.code} - {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                All transactions will be converted to this currency for reports
              </p>
            </div>
            <div className="space-y-2">
              <Label>Locale</Label>
              <Select value={locale} onValueChange={setLocale}>
                <SelectTrigger data-testid="select-locale">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LOCALES.map(l => (
                    <SelectItem key={l.code} value={l.code}>{l.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Affects number and date formatting
              </p>
            </div>
            <Button onClick={handleSavePreferences} disabled={saving} className="gap-2" data-testid="button-save-preferences">
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Preferences'}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              Exchange Rates
            </CardTitle>
            <CardDescription>
              Currency conversion rates (cached)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {Object.entries(exchangeRates.rates).slice(0, 8).map(([code, rate]) => (
                <div key={code} className="p-3 rounded-lg bg-muted text-center">
                  <p className="font-mono text-sm font-medium">{code}</p>
                  <p className="text-xs text-muted-foreground">{rate.toFixed(4)}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Last updated: {new Date(exchangeRates.lastUpdated).toLocaleDateString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-display">Plan & Billing</CardTitle>
            <CardDescription>
              Manage your subscription and features
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-muted/30">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium capitalize">{user?.plan || 'free'} Plan</p>
                  <p className="text-xs text-muted-foreground">
                    {user?.plan === 'premium' ? 'Unlimited access to all features' : 'Basic features limited'}
                  </p>
                </div>
              </div>
              {user?.plan !== 'premium' && (
                <Button size="sm" asChild data-testid="button-upgrade">
                  <a href="mailto:hello@ouaglabs.com?subject=Upgrade to Premium">
                    Contact Us to Upgrade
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
              Load sample data or reset your account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" onClick={handleLoadDemo} className="w-full gap-2" data-testid="button-load-demo-settings">
              <RefreshCw className="w-4 h-4" />
              Load Demo Data
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setShowResetDialog(true)} 
              className="w-full gap-2 text-destructive hover:text-destructive"
              data-testid="button-reset-data"
            >
              <Trash2 className="w-4 h-4" />
              Reset All Data
            </Button>
          </CardContent>
        </Card>
      </div>

      <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset All Data?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete all your transactions, categories, and settings. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleResetData} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Reset Everything
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppLayout>
  );
}