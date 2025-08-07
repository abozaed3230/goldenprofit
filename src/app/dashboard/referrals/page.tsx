"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Copy, Gift, Users } from "lucide-react";

export default function ReferralsPage() {
    const { toast } = useToast();
    const referralLink = "https://goldenprofit.app/register?ref=user123";

    const copyToClipboard = () => {
        navigator.clipboard.writeText(referralLink);
        toast({
            title: "تم نسخ الرابط!",
            description: "يمكنك الآن مشاركة رابط الإحالة الخاص بك.",
        });
    };

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">نظام الإحالة</h1>
                <p className="text-muted-foreground">
                    ادعُ أصدقاءك واكسب مكافآت على كل استثمار يقومون به.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>رابط الإحالة الخاص بك</CardTitle>
                    <CardDescription>
                        شارك هذا الرابط مع أصدقائك. ستحصل على عمولة 10% على إيداعهم الأول.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex w-full items-center space-x-2 space-x-reverse">
                        <Input type="text" value={referralLink} readOnly />
                        <Button type="button" size="icon" onClick={copyToClipboard}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">عدد الإحالات</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12</div>
                        <p className="text-xs text-muted-foreground">
                            مستخدمًا انضموا عبر رابطك.
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">أرباح الإحالات</CardTitle>
                        <Gift className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$150.00</div>
                        <p className="text-xs text-muted-foreground">
                            إجمالي الأرباح التي حققتها من الإحالات.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
