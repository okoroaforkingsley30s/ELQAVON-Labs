import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Briefcase, Copy, Send } from 'lucide-react';
import { toast } from 'sonner';
import { BRAND } from '@/config/brand';
import { EMAIL_DESTINATIONS, makeMailto, copyText } from '@/lib/emailDrafts';

export default function JobApplicationModal({ job, open, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', cover_letter: '', portfolio_url: '' });
  const [emailDraft, setEmailDraft] = useState(null);

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = [
      `Role or talent area: ${job.title}`, `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`, `Phone: ${form.phone.trim() || 'Not provided'}`,
      `Portfolio / LinkedIn: ${form.portfolio_url.trim() || 'Not provided'}`, '',
      'Cover letter:', form.cover_letter.trim() || 'Not provided', '',
      'If you want to include a CV or resume, attach the file in your email application before sending.',
    ].join('\n');
    const href = makeMailto(EMAIL_DESTINATIONS.careers, `Careers enquiry: ${job.title}`, body);
    setEmailDraft({ body, href });
    toast.success(`Your ${BRAND.displayName} careers email draft is ready. Review and send it from your email application.`);
  };

  const copyApplication = async () => {
    try {
      await copyText(emailDraft.body);
      toast.success('Application details copied. Paste them into an email to Careers.');
    } catch {
      toast.error('Copy is unavailable in this browser. Select and copy the application details below.');
    }
  };

  if (!job) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="glass-strong border-border/50 max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-lg">Register interest in {job.title}</DialogTitle>
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground pt-1">
            <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{job.dept}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
            {job.remote && <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-[10px] px-2 py-0">Remote</Badge>}
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-mono">Full Name *</Label>
              <Input value={form.name} onChange={e => update('name', e.target.value)} placeholder="Jane Smith" className="bg-muted/30 border-border/50" required />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-mono">Email *</Label>
              <Input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="jane@example.com" className="bg-muted/30 border-border/50" required />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-mono">Phone</Label>
              <Input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+234..." className="bg-muted/30 border-border/50" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-mono">Portfolio / LinkedIn</Label>
              <Input value={form.portfolio_url} onChange={e => update('portfolio_url', e.target.value)} placeholder="https://..." className="bg-muted/30 border-border/50" />
            </div>
          </div>

          <p className="text-xs leading-5 text-muted-foreground">You can attach your CV or resume from your email application. This website does not upload or store application files.</p>
          <p className="text-xs leading-5 text-muted-foreground">Do not include passwords, payment details or confidential credentials in your application.</p>

          <div className="space-y-1.5">
            <Label className="text-xs font-mono">Cover Letter</Label>
            <Textarea
              value={form.cover_letter}
              onChange={e => update('cover_letter', e.target.value)}
              placeholder="Tell us why you'd be a great fit for this role..."
              className="bg-muted/30 border-border/50 min-h-[120px]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground px-6">
              Prepare email draft
            </Button>
          </div>
          {emailDraft && <div role="status" className="space-y-3 rounded-lg border border-primary/20 bg-background p-4 text-sm leading-6"><p>Your careers email draft is ready. ELQAVON has not received it until you send it.</p><a href={emailDraft.href} className="inline-flex items-center gap-2 font-semibold text-primary underline"><Send aria-hidden="true" className="h-4 w-4" />Send via Email to {EMAIL_DESTINATIONS.careers}</a><div><Button type="button" variant="outline" onClick={copyApplication}><Copy aria-hidden="true" className="mr-2 h-4 w-4" />Copy application details</Button></div><pre className="max-h-40 overflow-auto whitespace-pre-wrap break-words rounded bg-muted/30 p-3 text-xs">{emailDraft.body}</pre></div>}
        </form>
      </DialogContent>
    </Dialog>
  );
}
