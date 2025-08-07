"use client"

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";

const formSchema = z.object({
  amount: z.coerce.number().positive({ message: "يجب أن يكون المبلغ أكبر من صفر." }),
  method: z.string({ required_error: "الرجاء اختيار طريقة السحب." }),
  address: z.string().min(5, { message: "الرجاء إدخال عنوان/رقم صحيح." }),
});

export default function WithdrawPage() {
    const { toast } = useToast();
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            address: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log("Withdrawal request:", values);
        setIsAlertOpen(true);
        form.reset();
    }
  
  return (
    <>
      <div className="flex flex-col gap-8 max-w-2xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">سحب الأرباح</h1>
          <p className="text-muted-foreground">
            اطلب سحب أرباحك إلى محفظتك أو حسابك.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>طلب سحب جديد</CardTitle>
            <CardDescription>
              الرصيد القابل للسحب: <span className="text-primary font-bold">$1,050.75</span>. تتم معالجة الطلبات خلال 24 ساعة.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>المبلغ (بالدولار)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="مثال: 100" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="method"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>طريقة السحب</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر طريقة لاستلام الأموال" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="vodafone-cash">فودافون كاش</SelectItem>
                          <SelectItem value="usdt">USDT (TRC20)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>رقم الهاتف / عنوان المحفظة</FormLabel>
                      <FormControl>
                        <Input placeholder="أدخل الرقم أو العنوان هنا" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full">إرسال طلب السحب</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>تم استلام طلبك بنجاح!</AlertDialogTitle>
            <AlertDialogDescription>
              لقد استلمنا طلب السحب الخاص بك وسنقوم بمعالجته في أقرب وقت ممكن. يمكنك متابعة حالة الطلب من سجل المعاملات.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setIsAlertOpen(false)}>حسنًا</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
