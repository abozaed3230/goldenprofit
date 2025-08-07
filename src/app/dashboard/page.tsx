import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, TrendingUp } from "lucide-react";
import Link from 'next/link';

export default function DashboardPage() {
  const stats = [
    {
      title: "إجمالي الرصيد",
      value: "$1,250.75",
      description: "الرصيد الكلي شامل الأرباح",
      icon: <TrendingUp className="h-6 w-6 text-primary" />,
    },
    {
      title: "الأرباح اليومية",
      value: "$15.30",
      description: "ربح وهمي محسوب لليوم",
      icon: <TrendingUp className="h-6 w-6 text-green-500" />,
    },
    {
      title: "الخطة الحالية",
      value: "الخطة الذهبية",
      description: "تنتهي في 25 يوم",
      icon: <TrendingUp className="h-6 w-6 text-yellow-500" />,
    },
     {
      title: "إجمالي المسحوبات",
      value: "$200.00",
      description: "مجموع المبالغ التي تم سحبها",
      icon: <ArrowLeft className="h-6 w-6 text-red-500" />,
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">لوحة التحكم</h1>
        <p className="text-muted-foreground">مرحباً بعودتك! إليك ملخص حسابك.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>إجراءات سريعة</CardTitle>
            <CardDescription>
              قم بإدارة استثماراتك وأموالك بسهولة من هنا.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="w-full sm:w-auto">
                <Link href="/dashboard/withdraw">سحب الأرباح</Link>
              </Button>
              <Button asChild variant="secondary" className="w-full sm:w-auto">
                <Link href="/dashboard/invest">إعادة الاستثمار</Link>
              </Button>
               <Button asChild variant="outline" className="w-full sm:w-auto">
                <Link href="/dashboard/deposit">إيداع جديد</Link>
              </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
