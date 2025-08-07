import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const profitHistory = [
  {
    date: "2024-05-20",
    description: "ربح يومي من الخطة الذهبية",
    amount: "+$15.30",
    type: "profit",
  },
  {
    date: "2024-05-19",
    description: "ربح يومي من الخطة الذهبية",
    amount: "+$15.25",
    type: "profit",
  },
  {
    date: "2024-05-18",
    description: "مكافأة إحالة",
    amount: "+$50.00",
    type: "bonus",
  },
  {
    date: "2024-05-18",
    description: "ربح يومي من الخطة الذهبية",
    amount: "+$15.22",
    type: "profit",
  },
  {
    date: "2024-05-17",
    description: "عملية سحب",
    amount: "-$200.00",
    type: "withdrawal",
  },
  {
    date: "2024-05-16",
    description: "إيداع أولي",
    amount: "+$1000.00",
    type: "deposit",
  },
];

export default function HistoryPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">سجل الأرباح والمعاملات</h1>
        <p className="text-muted-foreground">
          تابع جميع معاملاتك وأرباحك المحققة في مكان واحد.
        </p>
      </div>
      <div className="border rounded-lg">
        <Table>
          <TableCaption>قائمة بآخر معاملاتك.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="text-right">التاريخ</TableHead>
              <TableHead className="text-right">الوصف</TableHead>
              <TableHead className="text-right">النوع</TableHead>
              <TableHead className="text-left">المبلغ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {profitHistory.map((item) => (
              <TableRow key={item.date + item.description}>
                <TableCell className="font-medium">{item.date}</TableCell>
                <TableCell>{item.description}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      item.type === "profit" || item.type === "bonus"
                        ? "default"
                        : item.type === "withdrawal"
                        ? "destructive"
                        : "secondary"
                    }
                    className={item.type === 'profit' || item.type === 'bonus' ? 'bg-green-600/20 text-green-400 border-green-600/20' : ''}
                  >
                    {item.type === "profit" && "ربح"}
                    {item.type === "bonus" && "مكافأة"}
                    {item.type === "withdrawal" && "سحب"}
                    {item.type === "deposit" && "إيداع"}
                  </Badge>
                </TableCell>
                <TableCell
                  className={`text-left font-mono ${
                    item.amount.startsWith("+")
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {item.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
