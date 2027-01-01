import { useState, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { EMAIL_DESTINATIONS, makeMailto } from '@/lib/emailDrafts';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!email) return;
    const href = makeMailto(EMAIL_DESTINATIONS.information, 'Newsletter subscription request', `Please add ${email.trim()} to the ELQAVON newsletter list.\n\nI am sending this request from my email application.`);
    window.location.href = href;
    toast.success('Your newsletter request is ready in your email application. Send it to complete the request.');
  }, [email]);

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        type="email"
        placeholder="Subscribe to newsletter"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="bg-muted/50 border-border/50 text-sm"
      />
      <Button type="submit" size="icon" className="bg-primary hover:bg-primary/90 shrink-0" aria-label="Prepare newsletter email">
        <ArrowRight className="w-4 h-4" />
      </Button>
    </form>
  );
}
