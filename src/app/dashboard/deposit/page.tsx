"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Copy } from "lucide-react";
import Image from "next/image";

export default function DepositPage() {
    const { toast } = useToast();
    const usdtAddress = "TQx5f7a2d6gP9h3kLd8eRcVwZ7jY1bN4mS";

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({
            title: "تم النسخ!",
            description: "تم نسخ العنوان إلى الحافظة.",
        });
    };

    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">إيداع الأموال</h1>
                <p className="text-muted-foreground">
                    اختر طريقة الدفع المفضلة لديك واتبع التعليمات لإضافة رصيد إلى حسابك.
                </p>
            </div>

            <Card>
                <CardContent className="p-6">
                    <Tabs defaultValue="vodafone" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="vodafone">فودافون كاش</TabsTrigger>
                            <TabsTrigger value="usdt">USDT</TabsTrigger>
                        </TabsList>
                        <TabsContent value="vodafone">
                            <Card>
                                <CardHeader>
                                    <CardTitle>الإيداع عبر فودافون كاش</CardTitle>
                                    <CardDescription>
                                        يرجى تحويل المبلغ المطلوب إلى الرقم التالي ثم تأكيد العملية.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between rounded-lg border p-4">
                                        <p className="text-lg font-mono font-semibold">01012345678</p>
                                        <Button variant="ghost" size="icon" onClick={() => copyToClipboard("01012345678")}>
                                            <Copy className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                        بعد التحويل، يرجى إدخال المبلغ ورقم هاتفك لتأكيد الإيداع. قد تستغرق المراجعة بضع دقائق.
                                    </p>
                                    <div className="space-y-2">
                                        <Label htmlFor="vf-amount">المبلغ المحول</Label>
                                        <Input id="vf-amount" placeholder="مثال: 500" />
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="vf-phone">رقم هاتفك</Label>
                                        <Input id="vf-phone" placeholder="الرقم الذي تم التحويل منه" />
                                    </div>
                                    <Button className="w-full">تأكيد الإيداع</Button>
                                </CardContent>
                            </Card>
                        </TabsContent>
                        <TabsContent value="usdt">
                             <Card>
                                <CardHeader>
                                    <CardTitle>الإيداع عبر USDT (TRC20)</CardTitle>
                                    <CardDescription>
                                        أرسل المبلغ المطلوب إلى عنوان المحفظة أدناه.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-center">
                                       <Image src="https://placehold.co/200x200.png" alt="USDT QR Code" width={200} height={200} data-ai-hint="qr code" className="rounded-lg"/>
                                    </div>
                                     <div className="flex items-center justify-between rounded-lg border p-4">
                                        <p className="text-sm font-mono break-all">{usdtAddress}</p>
                                        <Button variant="ghost" size="icon" onClick={() => copyToClipboard(usdtAddress)}>
                                            <Copy className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                        بعد التحويل، يرجى إدخال المبلغ ومعرف العملية (TxID) لتأكيد الإيداع.
                                    </p>
                                    <div className="space-y-2">
                                        <Label htmlFor="usdt-amount">المبلغ (USDT)</Label>
                                        <Input id="usdt-amount" placeholder="مثال: 100" />
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="usdt-txid">معرف العملية (TxID)</Label>
                                        <Input id="usdt-txid" placeholder="معرف العملية من منصة التحويل" />
                                    </div>
                                    <Button className="w-full">تأكيد الإيداع</Button>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
