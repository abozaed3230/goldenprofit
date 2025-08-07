import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const investmentPlans = [
  {
    name: "الخطة البرونزية",
    amount: "500 دولار",
    weeklyProfit: "5%",
    duration: "30 يوم",
    features: ["دعم أساسي", "أرباح أسبوعية", "مخاطرة منخفضة"],
  },
  {
    name: "الخطة الفضية",
    amount: "1000 دولار",
    weeklyProfit: "7%",
    duration: "60 يوم",
    features: ["دعم متميز", "أرباح أسبوعية", "مدير حساب شخصي"],
    isPopular: true,
  },
  {
    name: "الخطة الذهبية",
    amount: "5000 دولار",
    weeklyProfit: "10%",
    duration: "90 يوم",
    features: ["دعم VIP", "أرباح يومية", "أولوية في السحب"],
  },
  {
    name: "خطة البلاتينيوم",
    amount: "10000 دولار",
    weeklyProfit: "15%",
    duration: "120 يوم",
    features: ["كل مميزات الذهبية", "مكافآت حصرية", "دعوات خاصة"],
  },
];

export default function InvestPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">الخطط الاستثمارية</h1>
        <p className="text-muted-foreground">
          اختر الخطة التي تناسب أهدافك المالية وابدأ في تحقيق الأرباح.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {investmentPlans.map((plan) => (
          <Card key={plan.name} className={`flex flex-col ${plan.isPopular ? 'border-primary border-2 shadow-lg' : ''}`}>
            {plan.isPopular && <div className="bg-primary text-primary-foreground text-center py-1 text-sm font-bold rounded-t-lg">الأكثر شيوعًا</div>}
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>
                استثمر <span className="font-bold text-primary">{plan.amount}</span> واحصل على أرباح تصل إلى <span className="font-bold text-primary">{plan.weeklyProfit}</span>.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-2 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
                 <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>المدة: {plan.duration}</span>
                  </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full">استثمر الآن</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
