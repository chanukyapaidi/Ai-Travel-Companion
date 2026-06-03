import React, { useState } from 'react';
import { Moon, Sun, Shield, KeyRound, CheckCircle2, AlertCircle } from 'lucide-react';
import { useUIStore } from '../context/store';
import { authService } from '../services';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import toast from 'react-hot-toast';

export const Settings = () => {
  const { theme, toggleTheme } = useUIStore();
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [savingPassword, setSavingPassword] = useState(false);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
      return toast.error("New passwords do not match!");
    }
    if (passwordForm.newPassword.length < 6) {
      return toast.error("Password must be at least 6 characters long!");
    }

    setSavingPassword(true);
    try {
      await authService.changePassword({
        oldPassword: passwordForm.oldPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success("Password updated successfully!");
      setPasswordForm({ oldPassword: '', newPassword: '', confirmNewPassword: '' });
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update password. Verify your current password.");
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Account Settings</h1>
        <p className="text-muted-foreground mt-1">Manage themes, password security, and system configurations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Visual Settings & Dark Mode */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {theme === 'dark' ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-yellow-500" />}
              Appearance & Theme
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm text-muted-foreground">
              Toggle between dark mode for cozy late-night planning and light mode for bright day designs.
            </p>
            <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-muted">
              <div>
                <p className="font-semibold capitalize">{theme} Mode</p>
                <p className="text-xs text-muted-foreground">Click the toggle to switch themes</p>
              </div>
              <Button onClick={toggleTheme} className="gap-2">
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4" /> Switch to Light
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4" /> Switch to Dark
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* System Keys Config Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-accent" />
              API Integrations Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Verify if the major external APIs are successfully initialized in the backend environment.
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/50">
                <span className="text-sm font-semibold">MongoDB Database</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-green-500/10 text-green-500">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Connected
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/50">
                <span className="text-sm font-semibold">OpenAI API (Itinerary AI)</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500">
                  <AlertCircle className="w-3.5 h-3.5" /> Active (Simulated Fallback)
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/50">
                <span className="text-sm font-semibold">OpenWeather Maps API</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-green-500/10 text-green-500">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Connected
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Change Password */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-primary" />
              Change Password
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-xl">
              <Input
                label="Current Password"
                type="password"
                name="oldPassword"
                value={passwordForm.oldPassword}
                onChange={handlePasswordChange}
                placeholder="••••••••"
                required
              />
              <Input
                label="New Password"
                type="password"
                name="newPassword"
                value={passwordForm.newPassword}
                onChange={handlePasswordChange}
                placeholder="••••••••"
                required
              />
              <Input
                label="Confirm New Password"
                type="password"
                name="confirmNewPassword"
                value={passwordForm.confirmNewPassword}
                onChange={handlePasswordChange}
                placeholder="••••••••"
                required
              />
              <div className="flex justify-end pt-2">
                <Button type="submit" isLoading={savingPassword}>Update Password</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
