import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import { Shield, Phone, AlertCircle, CheckCircle2, Lock, Heart } from 'lucide-react';
import { Checkbox } from '../components/ui/checkbox';

const HelpRequest = () => {
  const [supportType, setSupportType] = useState('');
  const [description, setDescription] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const supportTypes = [
    { value: 'mental-health', label: 'Mental Health Support', icon: '🧠' },
    { value: 'maternal-health', label: 'Maternal Health', icon: '🤰' },
    { value: 'general-health', label: 'General Health', icon: '❤️' },
    { value: 'emergency', label: 'Emergency Assistance', icon: '🚨' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!supportType) {
      toast.error('Please select a support type');
      return;
    }

    if (!description.trim()) {
      toast.error('Please describe your situation');
      return;
    }

    if (!consent) {
      toast.error('Please accept the privacy terms');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setIsSubmitting(false);
      toast.success('Help request submitted successfully!');
      
      // Reset form after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
        setSupportType('');
        setDescription('');
        setConsent(false);
      }, 5000);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto animate-in fade-in duration-500">
        <Card className="border-none shadow-xl">
          <CardContent className="p-12 text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Help Request Submitted</h2>
              <p className="text-gray-600 mb-6">
                Your request has been sent successfully. A trained volunteer from our partner organization will contact you within <span className="font-semibold text-teal-600">48 hours</span>.
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 space-y-3">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900 mb-2">What Happens Next?</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-teal-600 font-bold">1.</span>
                      <span>A trained volunteer will review your request</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-teal-600 font-bold">2.</span>
                      <span>They will reach out through our secure channel</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-teal-600 font-bold">3.</span>
                      <span>You can choose to share contact details at that time</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-teal-600 font-bold">4.</span>
                      <span>All conversations remain confidential</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <Button
              onClick={() => setSubmitted(false)}
              className="bg-teal-600 hover:bg-teal-700 text-white"
            >
              Submit Another Request
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Phone className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-bold text-gray-900">Anonymous Help Request</h1>
        </div>
        <p className="text-gray-600">
          Request support privately and safely. Your identity remains protected throughout the process.
        </p>
      </div>

      {/* Privacy Banner */}
      <Card className="border-none shadow-md bg-gradient-to-r from-purple-50 to-blue-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white rounded-xl shadow-sm">
              <Lock className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                Your Privacy is Our Priority
              </h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>No name, phone number, or identifiable information required</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Requests are queued locally and sent when you're online</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>You control what information to share later</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>All communications are confidential and stigma-free</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Help Request Form */}
      <Card className="border-none shadow-lg">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-indigo-50 border-b">
          <CardTitle className="text-xl">Request Support</CardTitle>
          <CardDescription>
            Tell us how we can help you. Your request is completely anonymous.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Support Type */}
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-3 block">
                What type of support do you need?
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {supportTypes.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setSupportType(type.value)}
                    className={`p-4 rounded-xl border-2 transition-all hover:scale-105 text-left ${
                      supportType === type.value
                        ? 'border-purple-500 bg-purple-50 shadow-md'
                        : 'border-gray-200 hover:border-purple-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{type.icon}</span>
                      <span className="font-medium text-gray-900">{type.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-sm font-medium text-gray-700 mb-2 block">
                Describe your situation
              </Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share what you're experiencing and how we can support you. Remember, you don't need to share any identifying information..."
                rows={6}
                className="resize-none"
              />
              <p className="text-xs text-gray-500 mt-2">
                {description.length} / 500 characters
              </p>
            </div>

            {/* Consent */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1 space-y-3">
                  <p className="text-sm text-gray-700">
                    By submitting this request, you understand that a trained volunteer will reach out to provide support. You maintain full control over what information you choose to share.
                  </p>
                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="consent"
                      checked={consent}
                      onCheckedChange={setConsent}
                      className="mt-0.5"
                    />
                    <Label htmlFor="consent" className="text-sm text-gray-700 cursor-pointer">
                      I understand and consent to receiving support through this service. I know my privacy will be respected.
                    </Label>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!supportType || !description.trim() || !consent || isSubmitting}
              className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white shadow-md hover:shadow-lg transition-all"
              size="lg"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Submitting Request...
                </>
              ) : (
                'Submit Anonymous Request'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Emergency Notice */}
      <Card className="border-none shadow-md bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-l-red-500">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white rounded-xl shadow-sm">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1 flex items-center gap-2">
                In Case of Emergency
              </h3>
              <p className="text-sm text-gray-700">
                If you or someone you know is in immediate danger or experiencing a medical emergency, please call emergency services or go to the nearest hospital immediately.
              </p>
              <div className="mt-3 flex gap-2">
                <Badge className="bg-red-100 text-red-700 border-0">
                  Emergency: 999
                </Badge>
                <Badge className="bg-orange-100 text-orange-700 border-0">
                  Mental Health Helpline: 16789
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HelpRequest;