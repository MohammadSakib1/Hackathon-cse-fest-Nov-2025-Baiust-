import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { vaccinationSchedule, ancSchedule } from '../mock';
import { Baby, Calendar, Heart, Syringe, CheckCircle2, AlertCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const HealthTracker = () => {
  const [trackerType, setTrackerType] = useState('maternal');
  const [expectedDate, setExpectedDate] = useState('');
  const [childBirthDate, setChildBirthDate] = useState('');
  const [showSchedule, setShowSchedule] = useState(false);

  const handleMaternalSubmit = () => {
    if (!expectedDate) {
      return;
    }
    setShowSchedule(true);
  };

  const handleChildSubmit = () => {
    if (!childBirthDate) {
      return;
    }
    setShowSchedule(true);
  };

  const calculateWeeksPregnant = (dueDate) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due - today;
    const diffWeeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7));
    return 40 - diffWeeks;
  };

  const calculateChildAge = (birthDate) => {
    const birth = new Date(birthDate);
    const today = new Date();
    const diffTime = today - birth;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.floor(diffDays / 30);
    const weeks = Math.floor((diffDays % 30) / 7);
    return { months, weeks, days: diffDays };
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Baby className="w-8 h-8 text-green-600" />
          <h1 className="text-3xl font-bold text-gray-900">Maternal & Child Health Tracker</h1>
        </div>
        <p className="text-gray-600">
          Track antenatal care visits and child vaccination schedules aligned with Bangladesh's health programs.
        </p>
      </div>

      {/* Privacy Banner */}
      <Card className="border-none shadow-md bg-gradient-to-r from-green-50 to-emerald-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white rounded-xl shadow-sm">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Your Data Stays Private</h3>
              <p className="text-sm text-gray-700">
                All health tracking data is stored locally on your device unless you explicitly choose to share it. Your privacy is respected at all times.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tracker Tabs */}
      <Tabs value={trackerType} onValueChange={(v) => { setTrackerType(v); setShowSchedule(false); }} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 h-auto gap-2 bg-transparent p-0">
          <TabsTrigger
            value="maternal"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-rose-500 data-[state=active]:text-white data-[state=inactive]:bg-white data-[state=inactive]:shadow-md h-auto py-4 px-6 rounded-lg transition-all"
          >
            <div className="flex flex-col items-center gap-2">
              <Heart className="w-6 h-6" />
              <span className="font-medium">Maternal Health (ANC)</span>
            </div>
          </TabsTrigger>
          <TabsTrigger
            value="child"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white data-[state=inactive]:bg-white data-[state=inactive]:shadow-md h-auto py-4 px-6 rounded-lg transition-all"
          >
            <div className="flex flex-col items-center gap-2">
              <Baby className="w-6 h-6" />
              <span className="font-medium">Child Health (Vaccination)</span>
            </div>
          </TabsTrigger>
        </TabsList>

        {/* Maternal Health Tab */}
        <TabsContent value="maternal" className="space-y-6">
          {!showSchedule ? (
            <Card className="border-none shadow-lg">
              <CardHeader className="bg-gradient-to-r from-pink-50 to-rose-50 border-b">
                <CardTitle className="text-xl">Antenatal Care (ANC) Tracker</CardTitle>
                <CardDescription>
                  Enter your expected delivery date to see your ANC visit schedule
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="max-w-md mx-auto space-y-4">
                  <div>
                    <Label htmlFor="expected-date" className="text-sm font-medium text-gray-700 mb-2 block">
                      Expected Delivery Date
                    </Label>
                    <input
                      type="date"
                      id="expected-date"
                      value={expectedDate}
                      onChange={(e) => setExpectedDate(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <Button
                    onClick={handleMaternalSubmit}
                    disabled={!expectedDate}
                    className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-md"
                    size="lg"
                  >
                    View ANC Schedule
                  </Button>
                </div>

                {/* Info Box */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-gray-700 space-y-1">
                      <p className="font-semibold">About Antenatal Care:</p>
                      <p>
                        ANC visits are essential for monitoring the health of both mother and baby during pregnancy. Regular checkups can help detect and prevent complications.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {/* Pregnancy Progress */}
              <Card className="border-none shadow-lg bg-gradient-to-r from-pink-50 to-rose-50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 font-medium mb-1">Current Progress</p>
                      <p className="text-3xl font-bold text-gray-900">
                        Week {calculateWeeksPregnant(expectedDate)}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Due Date: {new Date(expectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                    <Heart className="w-16 h-16 text-pink-500" />
                  </div>
                </CardContent>
              </Card>

              {/* ANC Schedule */}
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl">ANC Visit Schedule</CardTitle>
                      <CardDescription>Recommended antenatal checkup timeline</CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowSchedule(false)}
                    >
                      Change Date
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {ancSchedule.map((visit, idx) => (
                    <Card key={idx} className="border shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                            {idx + 1}
                          </div>
                          <div className="flex-1 space-y-3">
                            <div>
                              <h3 className="font-semibold text-gray-900 mb-1">{visit.visit}</h3>
                              <Badge className="bg-pink-100 text-pink-700 border-0">
                                <Calendar className="w-3 h-3 mr-1" />
                                {visit.timing}
                              </Badge>
                            </div>

                            <div>
                              <p className="text-xs font-semibold text-gray-600 mb-2 uppercase">Tests & Checkups:</p>
                              <div className="flex flex-wrap gap-1">
                                {visit.tests.map((test, tidx) => (
                                  <Badge key={tidx} variant="outline" className="text-xs border-gray-300 text-gray-700">
                                    {test}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <div className="bg-rose-50 rounded-lg p-3 border border-rose-100">
                              <p className="text-xs font-semibold text-gray-600 mb-1">Advice:</p>
                              <p className="text-sm text-gray-700">{visit.advice}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* Child Health Tab */}
        <TabsContent value="child" className="space-y-6">
          {!showSchedule ? (
            <Card className="border-none shadow-lg">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
                <CardTitle className="text-xl">Child Vaccination Tracker</CardTitle>
                <CardDescription>
                  Enter your child's birth date to see the vaccination schedule
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="max-w-md mx-auto space-y-4">
                  <div>
                    <Label htmlFor="birth-date" className="text-sm font-medium text-gray-700 mb-2 block">
                      Child's Birth Date
                    </Label>
                    <input
                      type="date"
                      id="birth-date"
                      value={childBirthDate}
                      onChange={(e) => setChildBirthDate(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      max={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <Button
                    onClick={handleChildSubmit}
                    disabled={!childBirthDate}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-md"
                    size="lg"
                  >
                    View Vaccination Schedule
                  </Button>
                </div>

                {/* Info Box */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-gray-700 space-y-1">
                      <p className="font-semibold">About EPI (Expanded Programme on Immunization):</p>
                      <p>
                        Bangladesh's EPI provides free vaccinations to protect children from serious diseases. Follow the schedule to ensure your child receives all necessary immunizations.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {/* Child Age */}
              <Card className="border-none shadow-lg bg-gradient-to-r from-green-50 to-emerald-50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 font-medium mb-1">Child's Age</p>
                      <p className="text-3xl font-bold text-gray-900">
                        {calculateChildAge(childBirthDate).months} months
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Born: {new Date(childBirthDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                    <Baby className="w-16 h-16 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              {/* Vaccination Schedule */}
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl">Vaccination Schedule (EPI)</CardTitle>
                      <CardDescription>Bangladesh's Expanded Programme on Immunization</CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowSchedule(false)}
                    >
                      Change Date
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {vaccinationSchedule.map((schedule, idx) => (
                    <Card key={idx} className="border shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                            <Syringe className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1 space-y-3">
                            <div>
                              <h3 className="font-semibold text-gray-900 mb-1">{schedule.age}</h3>
                            </div>

                            <div>
                              <p className="text-xs font-semibold text-gray-600 mb-2 uppercase">Vaccines:</p>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                {schedule.vaccines.map((vaccine, vidx) => (
                                  <div key={vidx} className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                                    <span className="text-sm text-gray-700 font-medium">{vaccine}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Support Card */}
      <Card className="border-none shadow-md bg-gradient-to-r from-blue-50 to-cyan-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white rounded-xl shadow-sm">
              <Heart className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-2">Need Support or Have Questions?</h3>
              <p className="text-sm text-gray-700 mb-3">
                Maternal and child health is important. If you have concerns or need guidance, our community health workers are here to help.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50">
                  Find Health Workers
                </Button>
                <Button variant="outline" className="border-teal-300 text-teal-700 hover:bg-teal-50">
                  Request Help
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HealthTracker;