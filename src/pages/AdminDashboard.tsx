import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, LineChart } from '@/components/charts';
import { 
  Activity, 
  Settings, 
  Shield, 
  Users
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function AdminDashboard() {
  const { user } = useAuth();

  // Mock data for charts
  // const barChartData = {
  //   labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  //   datasets: [
  //     {
  //       label: 'New Users',
  //       data: [33, 53, 85, 41, 44, 65],
  //       backgroundColor: 'rgba(99, 102, 241, 0.8)',
  //     },
  //   ],
  // };

  // const lineChartData = {
  //   labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  //   datasets: [
  //     {
  //       label: 'System Load',
  //       data: [0.4, 0.3, 0.5, 0.7, 0.9, 0.3, 0.2],
  //       fill: false,
  //       borderColor: 'rgba(59, 130, 246, 1)',
  //       tension: 0.1,
  //     },
  //   ],
  // };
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

  // Mock users for table
  const recentUsers = [
    { id: 1, name: 'Alice Smith', email: 'alice@example.com', role: 'User', status: 'active' },
    { id: 2, name: 'Bob Johnson', email: 'bob@example.com', role: 'Admin', status: 'active' },
    { id: 3, name: 'Carol Williams', email: 'carol@example.com', role: 'User', status: 'inactive' },
    { id: 4, name: 'Dave Brown', email: 'dave@example.com', role: 'User', status: 'active' },
    { id: 5, name: 'Eve Davis', email: 'eve@example.com', role: 'User', status: 'pending' },
  ];

  // Mock system events
  const systemEvents = [
    { id: 1, type: 'error', message: 'Database connection failed', time: '2 minutes ago' },
    { id: 2, type: 'warning', message: 'High memory usage detected', time: '15 minutes ago' },
    { id: 3, type: 'info', message: 'System backup completed', time: '1 hour ago' },
    { id: 4, type: 'success', message: 'New version deployed successfully', time: '3 hours ago' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'inactive':
        return 'bg-gray-500';
      case 'pending':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getEventBadge = (type: string) => {
    switch (type) {
      case 'error':
        return <Badge variant="destructive">Error</Badge>;
      case 'warning':
        return <Badge className="bg-yellow-500">Warning</Badge>;
      case 'info':
        return <Badge variant="secondary">Info</Badge>;
      case 'success':
        return <Badge className="bg-green-500">Success</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.firstName}. Here's what's happening in your system today.</p>
        </div>
        <Button>
          <Settings className="mr-2 h-4 w-4" />
          System Settings
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold">12,345</p>
                <p className="text-xs text-muted-foreground">+10.1% from last month</p>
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
                <p className="text-sm font-medium text-muted-foreground">System Health</p>
                <p className="text-2xl font-bold">98.3%</p>
                <p className="text-xs text-muted-foreground">+0.2% from yesterday</p>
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
                <p className="text-sm font-medium text-muted-foreground">Security Alerts</p>
                <p className="text-2xl font-bold">2</p>
                <p className="text-xs text-muted-foreground">-5 from last week</p>
              </div>
              <div className="rounded-full bg-primary/10 p-3">
                <Shield className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Sessions</p>
                <p className="text-2xl font-bold">243</p>
                <p className="text-xs text-muted-foreground">+12 since last hour</p>
              </div>
              <div className="rounded-full bg-primary/10 p-3">
                <Activity className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>New User Registrations</CardTitle>
            <CardDescription>Monthly user growth for the current year</CardDescription>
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
/>          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Load</CardTitle>
            <CardDescription>Weekly average system load</CardDescription>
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
/>          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
            <CardDescription>Newly registered users in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.role}</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <div className={`mr-2 h-2 w-2 rounded-full ${getStatusColor(user.status)}`} />
                        <span className="capitalize">{user.status}</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Events</CardTitle>
            <CardDescription>Recent system activity and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {systemEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>{getEventBadge(event.type)}</TableCell>
                    <TableCell>{event.message}</TableCell>
                    <TableCell>{event.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}