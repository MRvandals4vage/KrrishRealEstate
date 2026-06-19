import { Inquiry } from '../types';
import { Mail, Calendar, Trash2, ShieldCheck, Clock, CheckCircle } from 'lucide-react';

interface InquiryHistoryProps {
  inquiries: Inquiry[];
  onDeleteInquiry: (id: string) => void;
}

export default function InquiryHistory({ inquiries, onDeleteInquiry }: InquiryHistoryProps) {
  if (inquiries.length === 0) {
    return (
      <div className="bg-white/80 border border-outline-variant p-8 text-center rounded">
        <ShieldCheck className="w-12 h-12 text-primary/40 mx-auto mb-3" />
        <h4 className="text-sm font-bold text-neutral-800 uppercase tracking-wider mb-1">Your Concierge Portal is Empty</h4>
        <p className="text-xs text-on-surface-variant max-w-sm mx-auto leading-relaxed">
          Submit an inquiry on any featured architectural collection or direct form to begin your private investment dialogue.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3 mb-1">
        <h3 className="font-mono text-label-sm text-primary uppercase tracking-widest flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-primary" />
          Active Private Inquiries ({inquiries.length})
        </h3>
        <span className="text-[10px] text-neutral-400 font-mono uppercase bg-neutral-100 px-2 py-0.5 rounded">Secure End-to-End Encryption</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {inquiries.map((inq) => (
          <div 
            key={inq.id} 
            className="bg-white border border-outline-variant/50 p-5 rounded hover:shadow-md transition-all flex flex-col justify-between relative group"
          >
            {/* Delete button */}
            <button 
              onClick={() => onDeleteInquiry(inq.id)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer opacity-0 group-hover:opacity-100 focus:opacity-100"
              title="Withdraw inquiry"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded tracking-wider flex items-center gap-1 font-semibold ${
                  inq.status === 'Scheduled' 
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                    : 'bg-amber-50 text-amber-700 border border-amber-100'
                }`}>
                  {inq.status === 'Scheduled' ? (
                    <>
                      <CheckCircle className="w-2.5 h-2.5" />
                      Counsel Assigned
                    </>
                  ) : (
                    <>
                      <Clock className="w-2.5 h-2.5" />
                      Pending Review
                    </>
                  )}
                </span>
                
                <span className="text-[10px] text-neutral-400 font-mono">{new Date(inq.date).toLocaleDateString()}</span>
              </div>

              {inq.propertyName && (
                <h4 className="text-base font-bold text-primary tracking-tight mb-1">
                  {inq.propertyName}
                </h4>
              )}

              <p className="text-xs text-on-surface-variant font-mono mb-3 uppercase tracking-wider">{inq.inquiryType} dialogue</p>
              
              <p className="text-xs text-neutral-700 italic border-l-2 border-primary/20 pl-3 py-1 line-clamp-3 mb-4">
                "{inq.message}"
              </p>
            </div>

            <div className="border-t border-outline-variant/20 pt-3 flex flex-col gap-1 text-[11px] text-neutral-500">
              <div className="flex items-center gap-1.5 font-mono">
                <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span className="truncate">{inq.email}</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono">
                <Calendar className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>Private Counsel call pending</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
