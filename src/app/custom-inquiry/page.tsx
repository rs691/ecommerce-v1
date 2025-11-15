import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CustomInquiryForm } from './CustomInquiryForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CustomInquiryPage() {
  const image = PlaceHolderImages.find(img => img.id === '8');

  return (
    <div className="container py-12">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl font-bold font-headline mb-4">Bring Your Vision to Life</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Have a unique idea for a piece of furniture or a custom woodworking project? Fill out the form below to start a conversation with our artisans. We'll work with you to design and build something truly special.
          </p>
          <Card>
            <CardHeader>
              <CardTitle>Inquiry Form</CardTitle>
              <CardDescription>Tell us about your project.</CardDescription>
            </CardHeader>
            <CardContent>
                <CustomInquiryForm />
            </CardContent>
          </Card>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg hidden lg:block">
          {image && (
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
      </div>
    </div>
  );
}
