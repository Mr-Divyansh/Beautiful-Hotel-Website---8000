import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageSquare } from 'lucide-react';
import { hasVerifiedWhatsApp } from '../config/hotelConfig';
import { getWhatsAppUrl } from '../utils/whatsapp';

interface EnquiryResultPanelProps {
  message: string;
  heading: string;
  onReset?: () => void;
}

export function EnquiryResultPanel({ message, heading, onReset }: EnquiryResultPanelProps) {
  const [copied, setCopied] = useState(false);
  const whatsappUrl = getWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = message;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="page-enter mt-8 rounded-sm border border-[#12271D]/30 bg-[#F1EAE0] p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1.5">
        <h3 className="font-display text-2xl font-medium text-[#12271D]">{heading}</h3>
        <p className="text-sm leading-relaxed text-[#505E56]">
          Enquiries are <strong>not delivered automatically</strong>. Your message has been
          formatted below so you can review it and send it manually via WhatsApp.
        </p>
      </div>

      <pre className="whitespace-pre-wrap break-words rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] p-4 font-sans text-sm leading-relaxed text-[#18211C]">
        {message}
      </pre>

      {!hasVerifiedWhatsApp && (
        <div className="rounded-sm border border-[#8F6E34]/40 bg-[#FAF7F2] px-4 py-3 text-sm text-[#18211C]">
          <strong>Client confirmation required:</strong> Hotel Gulmarg’s official WhatsApp number
          is not yet configured. Copy the formatted enquiry above for testing, or add the verified
          number in{' '}
          <code className="text-xs font-mono bg-[#F1EAE0] px-1.5 py-0.5 rounded-sm">
            src/config/hotelConfig.ts
          </code>{' '}
          to enable direct WhatsApp launch.
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {hasVerifiedWhatsApp && whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#12271D] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#1E4030]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Open in WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-sm bg-[#505E56]/30 px-6 py-2.5 text-sm font-medium text-[#18211C]/60"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Number Pending</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleCopy}
          className="btn-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#12271D] px-5 py-2.5 text-sm font-medium text-[#12271D] hover:bg-[#12271D] hover:text-[#FAF7F2]"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Message Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Enquiry Message</span>
            </>
          )}
        </button>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-sm font-medium text-[#505E56] underline underline-offset-4 hover:text-[#12271D]"
          >
            Edit Enquiry
          </button>
        )}
      </div>

      <p className="text-xs text-[#505E56]">
        When WhatsApp opens, please press the Send button inside WhatsApp to deliver your enquiry to
        the hotel desk.
      </p>
    </div>
  );
}
