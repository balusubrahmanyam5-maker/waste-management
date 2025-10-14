'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Image from 'next/image';
import { AlertCircle, Bot, Image as ImageIcon, Loader2, MapPin, CheckCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { classifyWaste } from '@/ai/flows/waste-classification-from-image';
import type { ClassifyWasteOutput } from '@/ai/flows/waste-classification-from-image';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  image: z.custom<FileList>((v) => v instanceof FileList && v.length > 0, 'An image is required.'),
  location: z.string().min(1, 'Location is required.'),
  notes: z.string().optional(),
});

function fileToDataURI(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function ReportWasteForm() {
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [aiResult, setAiResult] = useState<ClassifyWasteOutput | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: 'Auto-detected: 123 Green St.',
      notes: '',
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    } else {
      setImagePreview(null);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const file = values.image[0];
    if (!file) return;

    setAiResult(null);
    setAiError(null);

    startTransition(async () => {
      try {
        const photoDataUri = await fileToDataURI(file);
        const result = await classifyWaste({
          photoDataUri,
          location: values.location,
          timestamp: new Date().toISOString(),
        });
        setAiResult(result);
        toast({
          title: 'Classification Successful',
          description: `The waste has been classified as ${result.category}.`,
        });
      } catch (error) {
        console.error('AI Classification Error:', error);
        setAiError('Failed to classify the image. Please try again.');
        toast({
          variant: 'destructive',
          title: 'An Error Occurred',
          description: 'Could not get a classification from the AI model.',
        });
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Waste Image</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="file-upload"
                    onChange={(e) => {
                      field.onChange(e.target.files);
                      handleImageChange(e);
                    }}
                    disabled={isPending}
                  />
                  <label
                    htmlFor="file-upload"
                    className="flex aspect-video w-full cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-border bg-muted/50 transition-colors hover:bg-muted"
                  >
                    {imagePreview ? (
                      <Image
                        src={imagePreview}
                        alt="Preview"
                        width={400}
                        height={225}
                        className="h-full w-full rounded-md object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <ImageIcon className="h-10 w-10" />
                        <span className="text-sm">Click or drag to upload image</span>
                      </div>
                    )}
                  </label>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Location</FormLabel>
              <FormControl>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Enter location" className="pl-10" {...field} disabled />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Additional Notes (Optional)</FormLabel>
              <FormControl>
                <Textarea placeholder="e.g., 'Large pile behind the supermarket'" {...field} disabled={isPending} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {isPending && (
          <Alert>
            <Bot className="h-4 w-4" />
            <AlertTitle>AI is thinking...</AlertTitle>
            <AlertDescription>Please wait while we analyze and classify the waste in your image.</AlertDescription>
          </Alert>
        )}

        {aiError && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Classification Failed</AlertTitle>
            <AlertDescription>{aiError}</AlertDescription>
          </Alert>
        )}

        {aiResult && (
          <Alert variant="default" className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertTitle className="text-green-800 dark:text-green-300">Classification Complete!</AlertTitle>
            <AlertDescription className="text-green-700 dark:text-green-400">
              This waste is classified as: <Badge className='capitalize ml-1' variant={aiResult.category === 'hazardous' ? 'destructive' : 'secondary'}>{aiResult.category}</Badge>
            </AlertDescription>
          </Alert>
        )}

        <Button type="submit" className="w-full" disabled={isPending || !!aiResult}>
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Bot className="mr-2 h-4 w-4" />
          )}
          {isPending ? 'Classifying...' : 'Submit & Classify Waste'}
        </Button>
      </form>
    </Form>
  );
}
