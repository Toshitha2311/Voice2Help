import React from 'react';
import { X, ExternalLink, Phone, CheckCircle, AlertCircle, FileText, Calendar, MapPin, Users } from 'lucide-react';

interface Scheme {
  id: string;
  name: string;
  nameHindi: string;
  nameTelugu: string;
  category: string;
  description: string;
  descriptionHindi: string;
  descriptionTelugu: string;
  eligibility: string;
  benefits: string;
  applicationLink: string;
  contactNumber: string;
  documents?: string[];
  applicationProcess?: string[];
  timeline?: string;
  targetAudience?: string;
  fundingAmount?: string;
}

interface SchemeDetailModalProps {
  scheme: Scheme;
  language: string;
  isOpen: boolean;
  onClose: () => void;
}

const SchemeDetailModal: React.FC<SchemeDetailModalProps> = ({ scheme, language, isOpen, onClose }) => {
  if (!isOpen) return null;

  const getName = () => {
    switch (language) {
      case 'te-IN': return scheme.nameTelugu;
      case 'hi-IN': return scheme.nameHindi;
      default: return scheme.name;
    }
  };

  const getDescription = () => {
    switch (language) {
      case 'te-IN': return scheme.descriptionTelugu;
      case 'hi-IN': return scheme.descriptionHindi;
      default: return scheme.description;
    }
  };

  const getLabels = () => {
    switch (language) {
      case 'te-IN':
        return {
          eligibility: 'అర్హత',
          benefits: 'ప్రయోజనాలు',
          documents: 'అవసరమైన పత్రాలు',
          process: 'దరఖాస్తు ప్రక్రియ',
          timeline: 'సమయ పరిధి',
          audience: 'లక్ష్య వర్గం',
          funding: 'నిధుల మొత్తం',
          apply: 'దరఖాస్తు చేయండి',
          contact: 'సంప్రదించండి',
          close: 'మూసివేయండి'
        };
      case 'hi-IN':
        return {
          eligibility: 'पात्रता',
          benefits: 'लाभ',
          documents: 'आवश्यक दस्तावेज',
          process: 'आवेदन प्रक्रिया',
          timeline: 'समय सीमा',
          audience: 'लक्षित समूह',
          funding: 'फंडिंग राशि',
          apply: 'आवेदन करें',
          contact: 'संपर्क करें',
          close: 'बंद करें'
        };
      default:
        return {
          eligibility: 'Eligibility',
          benefits: 'Benefits',
          documents: 'Required Documents',
          process: 'Application Process',
          timeline: 'Timeline',
          audience: 'Target Audience',
          funding: 'Funding Amount',
          apply: 'Apply Now',
          contact: 'Contact',
          close: 'Close'
        };
    }
  };

  const labels = getLabels();

  // Enhanced scheme data with additional details
  const enhancedScheme = {
    ...scheme,
    documents: scheme.documents || [
      'Aadhaar Card',
      'Income Certificate',
      'Bank Account Details',
      'Passport Size Photos'
    ],
    applicationProcess: scheme.applicationProcess || [
      'Visit the official website',
      'Fill the online application form',
      'Upload required documents',
      'Submit the application',
      'Track application status'
    ],
    timeline: scheme.timeline || '15-30 working days',
    targetAudience: scheme.targetAudience || 'All eligible citizens',
    fundingAmount: scheme.fundingAmount || 'As per scheme guidelines'
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{getName()}</h2>
              <p className="text-gray-600">{getDescription()}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Quick Info Cards */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-blue-900">{labels.audience}</h3>
              </div>
              <p className="text-blue-700 text-sm">{enhancedScheme.targetAudience}</p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5 text-green-600" />
                <h3 className="font-semibold text-green-900">{labels.timeline}</h3>
              </div>
              <p className="text-green-700 text-sm">{enhancedScheme.timeline}</p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="w-5 h-5 text-purple-600" />
                <h3 className="font-semibold text-purple-900">{labels.funding}</h3>
              </div>
              <p className="text-purple-700 text-sm">{enhancedScheme.fundingAmount}</p>
            </div>
          </div>

          {/* Detailed Sections */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Eligibility */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-semibold text-gray-900">{labels.eligibility}</h3>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-gray-700 leading-relaxed">{scheme.eligibility}</p>
                </div>
              </div>

              {/* Benefits */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">{labels.benefits}</h3>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-gray-700 leading-relaxed">{scheme.benefits}</p>
                </div>
              </div>

              {/* Required Documents */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="w-5 h-5 text-orange-600" />
                  <h3 className="text-lg font-semibold text-gray-900">{labels.documents}</h3>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <ul className="space-y-2">
                    {enhancedScheme.documents.map((doc, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-700">
                        <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Application Process */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="w-5 h-5 text-purple-600" />
                  <h3 className="text-lg font-semibold text-gray-900">{labels.process}</h3>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <ol className="space-y-3">
                    {enhancedScheme.applicationProcess.map((step, index) => (
                      <li key={index} className="flex gap-3">
                        <div className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                          {index + 1}
                        </div>
                        <span className="text-gray-700">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Phone className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <div className="space-y-2">
                    <p className="text-gray-700">
                      <span className="font-medium">Helpline:</span> {scheme.contactNumber}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Website:</span>{' '}
                      <a href={scheme.applicationLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        Official Portal
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Important Notes */}
              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl">
                <h4 className="font-semibold text-yellow-800 mb-2">Important Notes</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Ensure all documents are valid and up-to-date</li>
                  <li>• Keep application reference number safe</li>
                  <li>• Check eligibility criteria carefully before applying</li>
                  <li>• Contact helpline for any queries</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-2xl">
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={scheme.applicationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold"
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              {labels.apply}
            </a>
            
            <a
              href={`tel:${scheme.contactNumber}`}
              className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-semibold"
            >
              <Phone className="w-5 h-5 mr-2" />
              {labels.contact}
            </a>
            
            <button
              onClick={onClose}
              className="sm:w-auto px-6 py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition-colors font-semibold"
            >
              {labels.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchemeDetailModal;