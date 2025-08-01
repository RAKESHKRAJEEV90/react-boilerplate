import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, LineChart, PieChart, AreaChart } from '@/components/charts';
import { Activity, DollarSign, Users, Zap } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();

  // Mock data for charts
  const barChartData = [
  { month: 'Jan', sales: 65 },
  { month: 'Feb', sales: 59 },
  { month: 'Mar', sales: 80 },
  { month: 'Apr', sales: 81 },
  { month: 'May', sales: 56 },
  { month: 'Jun', sales: 55 },
];

  const lineChartData = [
  { month: 'Jan', traffic: 33 },
  { month: 'Feb', traffic: 53 },
  { month: 'Mar', traffic: 85 },
  { month: 'Apr', traffic: 41 },
  { month: 'May', traffic: 44 },
  { month: 'Jun', traffic: 65 },
];

  const pieChartData = [
  { name: 'Red', value: 300 },
  { name: 'Blue', value: 50 },
  { name: 'Yellow', value: 100 },
];

  const areaChartData = [
  { month: 'Jan', revenue: 33 },
  { month: 'Feb', revenue: 53 },
  { month: 'Mar', revenue: 85 },
  { month: 'Apr', revenue: 41 },
  { month: 'May', revenue: 44 },
  { month: 'Jun', revenue: 65 },
];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Welcome, {user?.firstName}</h1>
        <Button>Add New</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">$45,231.89</p>
                <p className="text-xs text-muted-foreground">+20.1% from last month</p>
              </div>
              <div className="rounded-full bg-primary/10 p-3">
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Subscriptions</p>
                <p className="text-2xl font-bold">+2,350</p>
                <p className="text-xs text-muted-foreground">+180.1% from last month</p>
              </div>
              <div className="rounded-full bg-primary/10 p-3">
                <Users className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Sales</p>
                <p className="text-2xl font-bold">+12,234</p>
                <p className="text-xs text-muted-foreground">+19% from last month</p>
              </div>
              <div className="rounded-full bg-primary/10 p-3">
                <Activity className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Now</p>
                <p className="text-2xl font-bold">+573</p>
                <p className="text-xs text-muted-foreground">+201 since last hour</p>
              </div>
              <div className="rounded-full bg-primary/10 p-3">
                <Zap className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
            <CardDescription>Monthly revenue for the current year</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart 
  data={barChartData} 
  xAxisDataKey="month"
  bars={[
    {
      dataKey: 'sales',
      name: 'Sales',
      fill: 'rgba(99, 102, 241, 0.8)'
    }
  ]}
  className="h-80 w-full"
/>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Website Traffic</CardTitle>
            <CardDescription>Daily visitors over time</CardDescription>
          </CardHeader>
          <CardContent>
            <LineChart 
  data={lineChartData} 
  xAxisDataKey="month"
  lines={[
    {
      dataKey: 'traffic',
      name: 'Traffic',
      stroke: 'rgba(59, 130, 246, 1)'
    }
  ]}
  className="h-80 w-full"
/>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales Distribution</CardTitle>
            <CardDescription>Sales by category</CardDescription>
          </CardHeader>
          <CardContent>
            <PieChart data={pieChartData} dataKey="value" className="h-80 w-full" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Trends</CardTitle>
            <CardDescription>Monthly revenue trends</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart 
  data={areaChartData} 
  xAxisDataKey="month"
  areas={[
    {
      dataKey: 'revenue',
      name: 'Revenue',
      fill: 'rgba(34, 211, 238, 0.2)'
    }
  ]}
  className="h-80 w-full"
/>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
