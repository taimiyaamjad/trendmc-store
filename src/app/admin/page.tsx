import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Welcome, Admin!</CardTitle>
            <CardDescription>Here's an overview of your store.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>You can manage products, view orders, and create gift cards from this panel.</p>
          </CardContent>
        </Card>
        {/* More dashboard cards will be added here */}
      </div>
    </div>
  );
}
