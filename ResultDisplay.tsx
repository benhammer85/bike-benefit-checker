
import React from 'react';
import { AnalysisResult, EligibilityStatus } from '../types';

interface ResultDisplayProps {
  result: AnalysisResult;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  const getStatusConfig = (status: EligibilityStatus) => {
    switch (status) {
      case EligibilityStatus.ELIGIBLE:
        return {
          icon: 'fa-check-circle',
          color: 'bg-emerald-500',
          textColor: 'text-emerald-950',
          borderColor: 'border-emerald-700',
          label: 'PASSED'
        };
      case EligibilityStatus.INELIGIBLE:
        return {
          icon: 'fa-times-circle',
          color: 'bg-red-600',
          textColor: 'text-white',
          borderColor: 'border-red-900',
          label: 'REJECTED'
        };
      case EligibilityStatus.ON_THE_FENCE:
      case EligibilityStatus.UNCLEAR:
      default:
        return {
          icon: 'fa-exclamation-triangle',
          color: 'bg-amber-400',
          textColor: 'text-amber-950',
          borderColor: 'border-amber-600',
          label: 'HOLD'
        };
    }
  };

  const config = getStatusConfig(result.status);
  const showContactButton = result.status === EligibilityStatus.ON_THE_FENCE || result.status === EligibilityStatus.UNCLEAR;

  // Clean up cost string to avoid displaying "null" or "N/A"
  const hasValidCost = result.estimatedCost && 
                       result.estimatedCost.toLowerCase() !== 'null' && 
                       result.estimatedCost.toLowerCase() !== 'n/a' && 
                       result.estimatedCost.trim() !== '';

  const mailtoLink = `mailto:commuterchoice@harvard.edu?subject=Eligibility Inquiry: ${result.itemName || 'Bike Item'}&body=Hi CommuterChoice Team,%0D%0A%0D%0AI would like to verify if the following item is eligible for the Bike Commuter Benefit:%0D%0A%0D%0AItem: ${result.itemName || 'Not specified'}%0D%0ACost: ${result.estimatedCost || 'Not specified'}%0D%0A%0D%0AThank you!`;

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
      {/* Inspection Tag Layout */}
      <div className="bg-white border-4 border-black brutalist-shadow relative overflow-hidden">
        {/* Hole Punch Design Element */}
        <div className="absolute top-1/2 -left-4 -translate-y-1/2 w-8 h-8 bg-[#f0f0f0] border-4 border-black rounded-full z-20"></div>
        
        <div className="flex flex-col md:flex-row">
            {/* Left Status Bar */}
            <div className={`${config.color} border-b-4 md:border-b-0 md:border-r-4 border-black p-8 flex flex-col items-center justify-center md:min-w-[200px]`}>
                <div className="text-5xl mb-4 text-black opacity-20"><i className={`fas ${config.icon}`}></i></div>
                <div className={`text-4xl font-black ${config.textColor} tracking-tighter uppercase italic`}>{config.label}</div>
            </div>

            {/* Content Area */}
            <div className="flex-grow p-8">
                <div className="flex justify-between items-start mb-6 border-b-2 border-dashed border-gray-200 pb-4">
                    <div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Detected Item</span>
                        <h3 className="text-2xl font-black text-black uppercase tracking-tight">{result.itemName || 'Analysis Report'}</h3>
                    </div>
                    {hasValidCost && (
                        <div className="bg-black text-white px-3 py-1 font-black text-sm italic">
                            {result.estimatedCost}
                        </div>
                    )}
                </div>

                <div className="mb-4">
                    <p className="text-lg font-bold text-gray-800 leading-tight mb-4">
                        {result.reasoning}
                    </p>
                    
                    <div className="space-y-2">
                        {result.recommendations.map((rec, i) => (
                            <div key={i} className="flex items-center gap-3 text-sm font-bold text-gray-600 bg-gray-50 p-2 border-l-4 border-black">
                                <i className="fas fa-check text-[10px]"></i>
                                <span>{rec}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Official Disclaimer */}
      <div className="bg-white border-4 border-black p-6 relative overflow-hidden brutalist-shadow-sm">
        <div className="absolute top-[-10px] right-[-10px] text-gray-100 text-6xl rotate-12 -z-0">
             <i className="fas fa-file-contract"></i>
        </div>
        <div className="relative z-10 flex gap-4">
            <div className="text-2xl text-black pt-1"><i className="fas fa-gavel"></i></div>
            <div>
                <h4 className="font-black text-black uppercase tracking-tight mb-1 italic">Notice of Non-Binding Determination</h4>
                <p className="text-xs font-bold text-gray-600 leading-snug uppercase tracking-tight">
                    Final decisions regarding reimbursement are made exclusively by CommuterChoice staff upon formal submission. This tool is intended for guidance purposes only and does not constitute a final determination of eligibility.
                </p>
            </div>
        </div>
      </div>

      {/* Warning Notice for Spouse Policy */}
      <div className="bg-red-50 border-4 border-black p-6 relative overflow-hidden">
        <div className="absolute top-[-10px] right-[-10px] text-red-100 text-6xl rotate-12 -z-0">
             <i className="fas fa-id-card"></i>
        </div>
        <div className="relative z-10 flex gap-4">
            <div className="text-2xl text-red-600 pt-1"><i className="fas fa-circle-info"></i></div>
            <div>
                <h4 className="font-black text-black uppercase tracking-tight mb-1">Mandatory Name Check</h4>
                <p className="text-sm font-bold text-red-900 leading-snug">
                    Receipts MUST be in the eligible employee's name. Expenses in a spouse's name will be rejected during the final verification process.
                </p>
            </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        {showContactButton && (
          <a
            href={mailtoLink}
            className="flex-grow bg-black text-white font-black py-5 px-6 brutalist-button hover:bg-red-700 transition-all text-center uppercase tracking-widest text-sm"
          >
            Contact CommuterChoice
          </a>
        )}
        <button
          onClick={onReset}
          className="flex-grow bg-white border-4 border-black text-black font-black py-5 px-6 brutalist-button hover:bg-gray-50 transition-all text-center uppercase tracking-widest text-sm"
        >
          ← Restart Check
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;
