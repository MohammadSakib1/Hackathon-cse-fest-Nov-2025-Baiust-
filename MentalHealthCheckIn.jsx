import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { moodOptions, getMockCheckInHistory } from '../mock';
import { toast } from 'sonner';
import { Calendar, TrendingUp, Heart, Smile } from 'lucide-react';

const MentalHealthCheckIn = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [notes, setNotes] = useState('');
  const [checkInHistory, setCheckInHistory] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Load mock history
    const history = getMockCheckInHistory();
    setCheckInHistory(history);
  }, []);

  const handleCheckIn = () => {
    if (!selectedMood) {
      toast.error('Please select your mood before submitting');
      return;
    }

    // Simulate saving check-in
    const newCheckIn = {
      date: new Date().toISOString().split('T')[0],
      mood: selectedMood,
      notes: notes
    };

    setCheckInHistory([...checkInHistory, newCheckIn]);
    setShowSuccess(true);
    toast.success('Daily check-in recorded successfully!');

    // Reset form
    setTimeout(() => {
      setSelectedMood(null);
      setNotes('');
      setShowSuccess(false);
    }, 2000);
  };

  const getMoodLabel = (value) => {
    return moodOptions.find(m => m.value === value)?.label || '';
  };

  const averageMood = checkInHistory.length > 0
    ? (checkInHistory.reduce((sum, item) => sum + item.mood, 0) / checkInHistory.length).toFixed(1)
    : 0;

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Heart className="w-8 h-8 text-pink-600" />
          <h1 className="text-3xl font-bold text-gray-900">Mental Health Check-In</h1>
        </div>
        <p className="text-gray-600">
          Take a moment to reflect on how you're feeling today. Your responses are private and stored locally.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-none shadow-md bg-gradient-to-br from-pink-50 to-rose-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Total Check-Ins</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{checkInHistory.length}</p>
              </div>
              <Calendar className="w-8 h-8 text-pink-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-gradient-to-br from-blue-50 to-cyan-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Average Mood</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{averageMood}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-gradient-to-br from-green-50 to-emerald-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Current Streak</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">5 days</p>
              </div>
              <Smile className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Check-In Form */}
      <Card className="border-none shadow-lg">
        <CardHeader className="bg-gradient-to-r from-pink-50 to-purple-50 border-b">
          <CardTitle className="text-xl">How are you feeling today?</CardTitle>
          <CardDescription>
            Select the option that best describes your current emotional state
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Mood Selection */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-3 block">Your Mood</label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {moodOptions.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setSelectedMood(mood.value)}
                  className={`p-4 rounded-xl border-2 transition-all hover:scale-105 ${
                    selectedMood === mood.value
                      ? 'border-pink-500 bg-pink-50 shadow-md'
                      : 'border-gray-200 hover:border-pink-300 bg-white'
                  }`}
                >
                  <div className="text-4xl mb-2">{mood.emoji}</div>
                  <div className="text-sm font-medium text-gray-700">{mood.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="text-sm font-medium text-gray-700 mb-2 block">
              Additional Notes (Optional)
            </label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What's on your mind? Share your thoughts or what influenced your mood today..."
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleCheckIn}
            disabled={!selectedMood || showSuccess}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white shadow-md hover:shadow-lg transition-all"
            size="lg"
          >
            {showSuccess ? '✓ Check-In Recorded' : 'Submit Check-In'}
          </Button>
        </CardContent>
      </Card>

      {/* Check-In History */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl">Your Mental Health Journey</CardTitle>
          <CardDescription>Track your emotional well-being over time</CardDescription>
        </CardHeader>
        <CardContent>
          {checkInHistory.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Heart className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>No check-ins yet. Start your journey today!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {checkInHistory.slice().reverse().map((item, index) => {
                const moodData = moodOptions.find(m => m.value === item.mood);
                return (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{moodData?.emoji}</div>
                      <div>
                        <p className="font-medium text-gray-900">{moodData?.label}</p>
                        <p className="text-sm text-gray-500">{item.date}</p>
                        {item.notes && (
                          <p className="text-sm text-gray-600 mt-1 italic">"{item.notes}"</p>
                        )}
                      </div>
                    </div>
                    <Badge
                      style={{ backgroundColor: `${moodData?.color}20`, color: moodData?.color }}
                      className="border-0"
                    >
                      {item.mood}/5
                    </Badge>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Support Message */}
      <Card className="border-none shadow-md bg-gradient-to-r from-blue-50 to-cyan-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white rounded-xl shadow-sm">
              <Heart className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Need Additional Support?</h3>
              <p className="text-sm text-gray-600 mb-3">
                If you're experiencing persistent sadness, anxiety, or need someone to talk to, we're here to help.
              </p>
              <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50">
                Request Anonymous Help
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MentalHealthCheckIn;
