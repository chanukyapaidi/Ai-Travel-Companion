import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Heart, Plane, ShieldCheck, Tag } from 'lucide-react';
import { useAuthStore } from '../context/store';
import { authService } from '../services';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import toast from 'react-hot-toast';

export const Profile = () => {
  const { user, setUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    profileImage: '',
    travelPreferences: {
      favoriteDestinations: [] as string[],
      preferredBudget: 'moderate' as 'budget' | 'moderate' | 'luxury',
      preferredTravelStyle: [] as string[],
      interests: [] as string[],
    },
  });

  const [newFavorite, setNewFavorite] = useState('');
  const [newStyle, setNewStyle] = useState('');
  const [newInterest, setNewInterest] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        bio: user.bio || '',
        profileImage: user.profileImage || '',
        travelPreferences: {
          favoriteDestinations: user.travelPreferences?.favoriteDestinations || [],
          preferredBudget: user.travelPreferences?.preferredBudget || 'moderate',
          preferredTravelStyle: user.travelPreferences?.preferredTravelStyle || [],
          interests: user.travelPreferences?.interests || [],
        },
      });
    }
  }, [user]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-muted-foreground">Please sign in to view your profile.</p>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBudgetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      travelPreferences: {
        ...prev.travelPreferences,
        preferredBudget: e.target.value as 'budget' | 'moderate' | 'luxury',
      },
    }));
  };

  const addFavorite = () => {
    if (!newFavorite.trim()) return;
    setFormData((prev) => ({
      ...prev,
      travelPreferences: {
        ...prev.travelPreferences,
        favoriteDestinations: [...prev.travelPreferences.favoriteDestinations, newFavorite.trim()],
      },
    }));
    setNewFavorite('');
  };

  const removeFavorite = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      travelPreferences: {
        ...prev.travelPreferences,
        favoriteDestinations: prev.travelPreferences.favoriteDestinations.filter((_, i) => i !== index),
      },
    }));
  };

  const addStyle = () => {
    if (!newStyle.trim()) return;
    setFormData((prev) => ({
      ...prev,
      travelPreferences: {
        ...prev.travelPreferences,
        preferredTravelStyle: [...prev.travelPreferences.preferredTravelStyle, newStyle.trim()],
      },
    }));
    setNewStyle('');
  };

  const removeStyle = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      travelPreferences: {
        ...prev.travelPreferences,
        preferredTravelStyle: prev.travelPreferences.preferredTravelStyle.filter((_, i) => i !== index),
      },
    }));
  };

  const addInterest = () => {
    if (!newInterest.trim()) return;
    setFormData((prev) => ({
      ...prev,
      travelPreferences: {
        ...prev.travelPreferences,
        interests: [...prev.travelPreferences.interests, newInterest.trim()],
      },
    }));
    setNewInterest('');
  };

  const removeInterest = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      travelPreferences: {
        ...prev.travelPreferences,
        interests: prev.travelPreferences.interests.filter((_, i) => i !== index),
      },
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updatedUser = await authService.updateProfile(formData);
      setUser(updatedUser);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-muted-foreground mt-1">Manage your details, bio, and personal AI travel preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Avatar & Basic Info */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border-2 border-border bg-card p-6 text-center space-y-6 relative overflow-hidden backdrop-blur-md bg-opacity-70"
          >
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary to-accent" />
            
            <div className="flex justify-center">
              <div className="w-32 h-32 rounded-full border-4 border-primary/20 bg-muted flex items-center justify-center overflow-hidden">
                {formData.profileImage ? (
                  <img src={formData.profileImage} alt={formData.name} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-16 h-16 text-muted-foreground" />
                )}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold">{user.name}</h2>
              <p className="text-sm text-muted-foreground flex items-center justify-center gap-1.5 mt-1">
                <Mail className="w-4 h-4" />
                {user.email}
              </p>
              {user.isVerified && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 mt-3 rounded-full text-xs font-semibold bg-green-500/10 text-green-500 border border-green-500/20">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified User
                </span>
              )}
            </div>

            <div className="border-t border-border pt-6 text-left">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Bio</p>
              <p className="text-sm leading-relaxed text-foreground/90">
                {user.bio || "No bio added yet. Add a short bio to let your Travel AI know you better!"}
              </p>
            </div>

            <div className="border-t border-border pt-6">
              {!isEditing ? (
                <Button className="w-full" onClick={() => setIsEditing(true)}>
                  Edit Profile & Preferences
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={handleSave} isLoading={saving}>
                    Save
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right Side: Preference Fields */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border-2 border-border bg-card p-6 space-y-6"
          >
            <h3 className="text-xl font-bold flex items-center gap-2 border-b border-border pb-3">
              <Plane className="w-5 h-5 text-primary" />
              Travel Preferences & AI Customization
            </h3>

            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                  />
                  <Input
                    label="Profile Image URL"
                    name="profileImage"
                    value={formData.profileImage}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Bio</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full rounded-lg border-2 border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Preferred Budget Class</label>
                    <select
                      value={formData.travelPreferences.preferredBudget}
                      onChange={handleBudgetChange}
                      className="w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="budget">Budget (Highly economic)</option>
                      <option value="moderate">Moderate (Standard comfort)</option>
                      <option value="luxury">Luxury (Premium travel)</option>
                    </select>
                  </div>
                </div>

                {/* Favorite destinations */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-foreground">Favorite Destinations</label>
                  <div className="flex gap-2">
                    <Input
                      value={newFavorite}
                      onChange={(e) => setNewFavorite(e.target.value)}
                      placeholder="e.g. Paris, Goa, Tokyo"
                      className="flex-1"
                    />
                    <Button type="button" onClick={addFavorite} variant="outline">Add</Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.travelPreferences.favoriteDestinations.map((dest, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                        {dest}
                        <button type="button" onClick={() => removeFavorite(i)} className="hover:text-red-500 font-bold">×</button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Travel styles */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-foreground">Preferred Travel Styles</label>
                  <div className="flex gap-2">
                    <Input
                      value={newStyle}
                      onChange={(e) => setNewStyle(e.target.value)}
                      placeholder="e.g. Adventure, Backpacking, Leisure"
                      className="flex-1"
                    />
                    <Button type="button" onClick={addStyle} variant="outline">Add</Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.travelPreferences.preferredTravelStyle.map((style, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20">
                        {style}
                        <button type="button" onClick={() => removeStyle(i)} className="hover:text-red-500 font-bold">×</button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interests */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-foreground">Interests / Hobbies</label>
                  <div className="flex gap-2">
                    <Input
                      value={newInterest}
                      onChange={(e) => setNewInterest(e.target.value)}
                      placeholder="e.g. Beaches, Nightlife, Hiking, Museums"
                      className="flex-1"
                    />
                    <Button type="button" onClick={addInterest} variant="outline">Add</Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.travelPreferences.interests.map((int, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-muted text-muted-foreground border border-border">
                        {int}
                        <button type="button" onClick={() => removeInterest(i)} className="hover:text-red-500 font-bold">×</button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button type="submit" isLoading={saving}>Save Changes</Button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Preferred Budget Tier</p>
                  <p className="text-lg font-bold text-primary capitalize">
                    {user.travelPreferences?.preferredBudget || 'Moderate'}
                  </p>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    Favorite Destinations
                  </p>
                  {formData.travelPreferences.favoriteDestinations.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {formData.travelPreferences.favoriteDestinations.map((dest, i) => (
                        <span key={i} className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                          {dest}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No destinations listed yet. Edit profile to add some!</p>
                  )}
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Plane className="w-4 h-4 text-accent" />
                    Preferred Travel Styles
                  </p>
                  {formData.travelPreferences.preferredTravelStyle.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {formData.travelPreferences.preferredTravelStyle.map((style, i) => (
                        <span key={i} className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-accent/10 text-accent border border-accent/20">
                          {style}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No travel styles configured.</p>
                  )}
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-muted-foreground" />
                    Interests & Activities
                  </p>
                  {formData.travelPreferences.interests.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {formData.travelPreferences.interests.map((interest, i) => (
                        <span key={i} className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-muted text-muted-foreground border border-border">
                          {interest}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No interests listed.</p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
