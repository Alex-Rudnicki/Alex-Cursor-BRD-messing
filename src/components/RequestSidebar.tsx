'use client';

import { useState } from 'react';

interface Supplier {
  id: string;
  name: string;
  spend: number;
  emissions: number;
  maturity: 'high' | 'medium' | 'low';
  disclosing: boolean;
  settingTargets: boolean;
  reducing: boolean;
  missingCriteria: string[];
}

interface RequestSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSuppliers: string[];
  suppliers: Supplier[];
}

export default function RequestSidebar({
  isOpen,
  onClose,
  selectedSuppliers,
  suppliers
}: RequestSidebarProps) {
  const [contactMethod, setContactMethod] = useState<'ditchcarbon' | 'direct' | null>(null);
  const [emailList, setEmailList] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const selectedSupplierData = suppliers.filter(s => selectedSuppliers.includes(s.id));
  const claimUrl = 'https://ditchcarbon.com/claim-organization';

  const handleDitchCarbonContact = () => {
    setContactMethod('ditchcarbon');
  };

  const handleDirectContact = () => {
    setContactMethod('direct');
  };

  const handleEmailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      // Simulate file processing
      setTimeout(() => {
        setEmailList('supplier1@example.com\nsupplier2@example.com\nsupplier3@example.com');
        setIsUploading(false);
      }, 2000);
    }
  };

  const handleSendRequests = () => {
    // Simulate sending requests
    alert('Requests sent successfully!');
    onClose();
  };

  const copyClaimUrl = () => {
    navigator.clipboard.writeText(claimUrl);
    alert('Claim URL copied to clipboard!');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
      <div className="w-96 bg-white h-full shadow-xl">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-900">Request Supplier Action</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {selectedSupplierData.length} suppliers selected
          </p>
        </div>

        <div className="p-6 space-y-6">
          {!contactMethod ? (
            <>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Choose Contact Method</h3>
                <div className="space-y-4">
                  <button
                    onClick={handleDitchCarbonContact}
                    className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-left"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">DitchCarbon Contacts Suppliers</h4>
                        <p className="text-sm text-gray-600">Upload email list and we'll reach out automatically</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={handleDirectContact}
                    className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-left"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Your Organization Contacts</h4>
                        <p className="text-sm text-gray-600">Copy the claim link and email suppliers directly</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </>
          ) : contactMethod === 'ditchcarbon' ? (
            <div className="space-y-4">
              <div className="flex items-center">
                <button
                  onClick={() => setContactMethod(null)}
                  className="mr-3 text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h3 className="text-lg font-medium text-gray-900">DitchCarbon Contact</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload Email List (CSV)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleEmailUpload}
                      className="hidden"
                      id="email-upload"
                    />
                    <label htmlFor="email-upload" className="cursor-pointer">
                      {isUploading ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                          <span className="ml-2 text-gray-600">Processing...</span>
                        </div>
                      ) : (
                        <div>
                          <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <p className="mt-2 text-sm text-gray-600">Click to upload CSV file</p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                {emailList && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email List Preview
                    </label>
                    <textarea
                      value={emailList}
                      readOnly
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                    />
                  </div>
                )}

                <button
                  onClick={handleSendRequests}
                  disabled={!emailList}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Send Requests via DitchCarbon
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center">
                <button
                  onClick={() => setContactMethod(null)}
                  className="mr-3 text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h3 className="text-lg font-medium text-gray-900">Direct Contact</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Claim Organization URL
                  </label>
                  <div className="flex">
                    <input
                      type="text"
                      value={claimUrl}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md text-sm bg-gray-50"
                    />
                    <button
                      onClick={copyClaimUrl}
                      className="px-4 py-2 bg-gray-100 border border-gray-300 border-l-0 rounded-r-md hover:bg-gray-200 transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Next Steps</h4>
                  <ol className="text-sm text-blue-800 space-y-1">
                    <li>1. Copy the claim URL above</li>
                    <li>2. Email your selected suppliers</li>
                    <li>3. Ask them to complete the claim flow</li>
                    <li>4. Track their progress in the dashboard</li>
                  </ol>
                </div>

                <div className="text-sm text-gray-600">
                  <p className="mb-2">Selected suppliers:</p>
                  <div className="max-h-32 overflow-y-auto">
                    {selectedSupplierData.map(supplier => (
                      <div key={supplier.id} className="text-gray-700 py-1">
                        • {supplier.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 