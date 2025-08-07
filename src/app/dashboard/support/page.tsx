"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  name: z.string().min(2, { message: "الرجاء إدخال اسمك." }),
  email: z.string().email({ message: "الرجاء إدخال بريد إلكتروني صحيح." }),
  message: z.string().min(10, { message: "يجب أن تكون الرسالة 10 أحرف على الأقل." }),
});

export default function SupportPage() {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log("Support request:", values);
        toast({
            title: "تم إرسال رسالتك بنجاح!",
            description: "سيقوم فريق الدعم بالرد عليك في أقرب وقت ممكن.",
        });
        form.reset();
    }

    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
             <div>
                <h1 className="text-3xl font-bold tracking-tight">الدعم الفني</h1>
                <p className="text-muted-foreground">
                    هل تحتاج إلى مساعدة؟ تواصل معنا عبر القنوات التالية.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>إرسال رسالة</CardTitle>
                    <CardDescription>
                        املأ النموذج أدناه وسيقوم أحد أعضاء فريقنا بالرد عليك.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                     <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                             <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>الاسم</FormLabel>
                                        <FormControl>
                                            <Input placeholder="اسمك الكامل" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>البريد الإلكتروني</FormLabel>
                                        <FormControl>
                                            <Input placeholder="بريدك الإلكتروني" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>رسالتك</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="كيف يمكننا مساعدتك؟" className="min-h-[120px]" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit">إرسال الرسالة</Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <div className="flex items-center space-x-4 space-x-reverse">
                <Separator className="flex-1" />
                <span className="text-muted-foreground text-sm">أو</span>
                <Separator className="flex-1" />
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>الدعم الفوري</CardTitle>
                    <CardDescription>
                        للحصول على مساعدة سريعة، تواصل معنا مباشرة عبر واتساب.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                        <Button className="w-full" variant="secondary">
                           تواصل معنا عبر واتساب
                        </Button>
                    </a>
                </CardContent>
            </Card>
        </div>
    );
}
