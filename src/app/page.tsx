import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export default function SplashPage() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center justify-center text-center space-y-6">
        <Logo className="w-24 h-24 text-primary" />
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-primary">
            GoldenProfit
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-md">
            استثمر بذكاء، وحقق أرباحًا ذهبية. انضم إلينا الآن وابدأ رحلتك نحو النجاح المالي.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
          <Button asChild size="lg" className="w-full">
            <Link href="/login">تسجيل الدخول</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full">
            <Link href="/register">إنشاء حساب جديد</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
