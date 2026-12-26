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
      // Fallback selection copy for restricted environments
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
      className="mt-8 rounded-sm border border-[#163024]/25 bg-[#F3EDE2] p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1.5">
        <h3 className="font-display text-2xl font-medium text-[#163024]">{heading}</h3>
        <p className="text-sm leading-relaxed text-[#526058]">
          Enquiries are <strong>not delivered automatically</strong>. Your message has been
          formatted below so you can review it and send it manually via WhatsApp.
        </p>
      </div>

      <pre className="whitespace-pre-wrap break-words rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] p-4 font-sans text-sm leading-relaxed text-[#1A231E]">
        {message}
      </pre>

      {!hasVerifiedWhatsApp && (
        <div className="rounded-sm border border-[#8F6E34]/35 bg-[#FAF7F2] px-4 py-3 text-sm text-[#1A231E]">
          <strong>Client confirmation required:</strong> Hotel Gulmarg’s official WhatsApp number
          is not yet connected. You can copy the formatted enquiry above for testing or follow-up.
          Once the hotel confirms its WhatsApp number in{' '}
          <code className="text-xs font-mono bg-[#F3EDE2] px-1.5 py-0.5 rounded-sm">
            src/config/hotelConfig.ts
          </code>
          , the direct WhatsApp launch button activates automatically.
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {hasVerifiedWhatsApp && whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#163024] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F4131]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Open in WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-sm bg-[#526058]/35 px-6 py-2.5 text-sm font-medium text-[#1A231E]/60"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Number Pending</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#163024] px-5 py-2.5 text-sm font-medium text-[#163024] transition-colors hover:bg-[#163024] hover:text-[#FAF7F2]"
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
            className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-sm font-medium text-[#526058] underline underline-offset-4 hover:text-[#163024]"
          >
            Edit Enquiry
          </button>
        )}
      </div>

      <p className="text-xs text-[#526058]">
        When WhatsApp opens, please press the Send button inside WhatsApp to deliver your enquiry to
        the hotel desk.
      </p>
    </div>
  );
}
