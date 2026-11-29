import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { useSiteSettings } from '../../context/SiteSettingsContext';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../../utils/whatsapp';

export default function EnquiryAction({ className, packageName, reference }) {
  const { settings } = useSiteSettings();
  const context = packageName ? 'package' : reference ? 'enquiry_followup' : 'general';
  const message = buildWhatsAppMessage(context, { packageName, reference });
  const url = buildWhatsAppUrl(message, settings.whatsapp_number);
  if (url === '#') {
    return <Link className={className} to={reference ? '/contact' : '/enquiry'} state={packageName ? { message } : undefined}>
      {reference ? 'Contact Eventra' : 'Enquire about an event'} <ArrowRight size={15} aria-hidden="true" />
    </Link>;
  }
  return <a className={className} href={url} target="_blank" rel="noreferrer">
    <MessageCircle size={15} aria-hidden="true" /> Chat on WhatsApp
  </a>;
}
