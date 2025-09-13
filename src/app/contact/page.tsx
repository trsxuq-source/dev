import { ContactForm } from '@/components/contact/contact-form';
import { Card } from '@/components/ui/card';
import { SectionHeader } from '@/components/ui/section-header';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | DevCraft Studios',
  description:
    'Get in touch with our team for your web development projects and inquiries.',
};

export default function ContactPage() {
  return (
    <>
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-muted/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Contact Us
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Have a project in mind? We'd love to hear about it.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                title="Get in touch"
                subtitle="Tell us about your project and how we can help you achieve your goals."
                centered={false}
              />

              <div className="space-y-6 mt-12">
                <Card className="bg-muted/50 p-6 flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-2">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">Email us</h3>
                    <p className="mt-1 text-muted-foreground">
                      Our friendly team is here to help.
                    </p>
                    <p className="mt-2 text-primary">hello@devcraft.studio</p>
                  </div>
                </Card>

                <Card className="bg-muted/50 p-6 flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-2">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">Visit us</h3>
                    <p className="mt-1 text-muted-foreground">
                      Come say hello at our office.
                    </p>
                    <p className="mt-2">
                      123 Tech Lane, San Francisco, CA 94107
                    </p>
                  </div>
                </Card>

                <Card className="bg-muted/50 p-6 flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-2">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">Call us</h3>
                    <p className="mt-1 text-muted-foreground">
                      Mon-Fri from 9AM to 6PM EST.
                    </p>
                    <p className="mt-2">+1 (555) 123-4567</p>
                  </div>
                </Card>
              </div>
            </div>

            <Card className="p-6 lg:p-8">
              <h2 className="text-2xl font-bold mb-6">
                Tell us about your project
              </h2>
              <ContactForm />
            </Card>
          </div>

          <div className="mt-16">
            <div className="aspect-[16/9] rounded-lg overflow-hidden">
              {/* Google Maps Embed */}
              <iframe
                title="DevCraft Studios Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25284.441545052686!2d-122.41941123889461!3d37.773716346262754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1646927851374!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
