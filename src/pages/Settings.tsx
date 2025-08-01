import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/utils/api';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Check, Mail, ShieldAlert } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const passwordFormSchema = z.object({
  currentPassword: z.string().min(1, { message: 'Current password is required.' }),
  newPassword: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const smtpFormSchema = z.object({
  host: z.string().min(1, { message: 'SMTP host is required.' }),
  port: z.string().min(1, { message: 'Port is required.' }),
  username: z.string().min(1, { message: 'Username is required.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
  fromEmail: z.string().email({ message: 'Please enter a valid email address.' }),
  fromName: z.string().min(1, { message: 'From name is required.' }),
  encryption: z.enum(['none', 'ssl', 'tls']),
  enableVerification: z.boolean().optional(),
});

type PasswordFormValues = z.infer<typeof passwordFormSchema>;
type SmtpFormValues = z.infer<typeof smtpFormSchema>;

export default function Settings() {
  const { user } = useAuth();
  const [isPasswordSubmitting, setIsPasswordSubmitting] = useState(false);
  const [isSmtpSubmitting, setIsSmtpSubmitting] = useState(false);
  const [isSmtpTesting, setIsSmtpTesting] = useState(false);
  const [smtpTestResult, setSmtpTestResult] = useState<{ success: boolean; message: string } | null>(null);
  
  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });
  
  const smtpForm = useForm<SmtpFormValues>({
    resolver: zodResolver(smtpFormSchema),
    defaultValues: {
      host: '',
      port: '587',
      username: '',
      password: '',
      fromEmail: '',
      fromName: 'Enterprise Boilerplate',
      encryption: 'tls',
      enableVerification: true,
    },
  });
  
  const onPasswordSubmit = async (values: PasswordFormValues) => {
    setIsPasswordSubmitting(true);
    try {
      // Mock API call - in a real application, this would call your backend API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Password updated successfully');
      passwordForm.reset({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      toast.error('Failed to update password');
    } finally {
      setIsPasswordSubmitting(false);
    }
  };
  
  const onSmtpSubmit = async (values: SmtpFormValues) => {
    setIsSmtpSubmitting(true);
    try {
      // Mock API call - in a real application, this would call your backend API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('SMTP settings updated successfully');
    } catch (error) {
      toast.error('Failed to update SMTP settings');
    } finally {
      setIsSmtpSubmitting(false);
    }
  };

  const handleTestSmtp = async () => {
    const values = smtpForm.getValues();
    setIsSmtpTesting(true);
    setSmtpTestResult(null);
    
    try {
      // In a real application, this would call your backend API to test the SMTP connection
      // Mock successful response
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const result = {
        success: true,
        message: 'SMTP connection successful. Test email sent.',
      };
      
      setSmtpTestResult(result);
      
      if (result.success) {
        toast.success('SMTP test successful');
      } else {
        toast.error('SMTP test failed');
      }
    } catch (error) {
      setSmtpTestResult({
        success: false,
        message: 'Connection failed. Please check your settings and try again.',
      });
      toast.error('SMTP test failed');
    } finally {
      setIsSmtpTesting(false);
    }
  };

  if (!user) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">User Not Found</h1>
          <p className="text-muted-foreground">Please sign in to view settings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences.</p>
      </div>

      <Tabs defaultValue="account">
        <TabsList className="mb-4 w-full max-w-md">
          <TabsTrigger value="account" className="flex-1">
            Account
          </TabsTrigger>
          <TabsTrigger value="security" className="flex-1">
            Security
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex-1">
            Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Email Notifications</CardTitle>
              <CardDescription>
                Configure how you receive email notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="security-emails" defaultChecked />
                  <label htmlFor="security-emails" className="text-sm font-medium leading-none">
                    Security alerts
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="product-emails" defaultChecked />
                  <label htmlFor="product-emails" className="text-sm font-medium leading-none">
                    Product updates
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="newsletter-emails" />
                  <label htmlFor="newsletter-emails" className="text-sm font-medium leading-none">
                    Newsletter
                  </label>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save Preferences</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>SMTP Configuration</CardTitle>
              <CardDescription>
                Configure SMTP settings for sending emails from the application.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...smtpForm}>
                <form onSubmit={smtpForm.handleSubmit(onSmtpSubmit)} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      control={smtpForm.control}
                      name="host"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>SMTP Host</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="smtp.example.com"
                              {...field}
                              disabled={isSmtpSubmitting || isSmtpTesting}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={smtpForm.control}
                      name="port"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Port</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="587"
                              {...field}
                              disabled={isSmtpSubmitting || isSmtpTesting}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      control={smtpForm.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Username</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="user@example.com"
                              {...field}
                              disabled={isSmtpSubmitting || isSmtpTesting}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={smtpForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <Input 
                              type="password"
                              placeholder="••••••••"
                              {...field}
                              disabled={isSmtpSubmitting || isSmtpTesting}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      control={smtpForm.control}
                      name="fromEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>From Email</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="noreply@example.com"
                              {...field}
                              disabled={isSmtpSubmitting || isSmtpTesting}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={smtpForm.control}
                      name="fromName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>From Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enterprise Boilerplate"
                              {...field}
                              disabled={isSmtpSubmitting || isSmtpTesting}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={smtpForm.control}
                    name="encryption"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Encryption</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                          disabled={isSmtpSubmitting || isSmtpTesting}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select encryption type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            <SelectItem value="ssl">SSL</SelectItem>
                            <SelectItem value="tls">TLS</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={smtpForm.control}
                    name="enableVerification"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            disabled={isSmtpSubmitting || isSmtpTesting}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            Enable SSL Certificate Verification
                          </FormLabel>
                          <FormDescription>
                            Verify SSL certificates when connecting to SMTP server.
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />

                  {smtpTestResult && (
                    <Alert className={smtpTestResult.success ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
                      {smtpTestResult.success ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <ShieldAlert className="h-4 w-4 text-red-600" />
                      )}
                      <AlertTitle>
                        {smtpTestResult.success ? "Success" : "Failed"}
                      </AlertTitle>
                      <AlertDescription className={smtpTestResult.success ? "text-green-600" : "text-red-600"}>
                        {smtpTestResult.message}
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="flex gap-2">
                    <Button 
                      type="button" 
                      variant="outline"
                      onClick={handleTestSmtp}
                      disabled={isSmtpSubmitting || isSmtpTesting}
                    >
                      {isSmtpTesting ? "Testing..." : "Test Connection"}
                    </Button>
                    <Button 
                      type="submit"
                      disabled={isSmtpSubmitting || isSmtpTesting}
                    >
                      {isSmtpSubmitting ? "Saving..." : "Save Settings"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>
                Change your password here. After saving, you'll be logged out.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...passwordForm}>
                <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
                  <FormField
                    control={passwordForm.control}
                    name="currentPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Password</FormLabel>
                        <FormControl>
                          <Input 
                            type="password" 
                            placeholder="••••••••"
                            {...field}
                            disabled={isPasswordSubmitting}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={passwordForm.control}
                    name="newPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>New Password</FormLabel>
                        <FormControl>
                          <Input 
                            type="password" 
                            placeholder="••••••••"
                            {...field}
                            disabled={isPasswordSubmitting}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={passwordForm.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirm New Password</FormLabel>
                        <FormControl>
                          <Input 
                            type="password" 
                            placeholder="••••••••"
                            {...field}
                            disabled={isPasswordSubmitting}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit"
                    disabled={isPasswordSubmitting}
                  >
                    {isPasswordSubmitting ? "Updating..." : "Update Password"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Two-Factor Authentication</CardTitle>
              <CardDescription>
                Add an extra layer of security to your account.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">Authenticator App</h3>
                  <p className="text-sm text-muted-foreground">
                    Use an authenticator app to get 2FA codes when signing in.
                  </p>
                </div>
                <Button variant="outline">Setup</Button>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">SMS Authentication</h3>
                  <p className="text-sm text-muted-foreground">
                    Receive a code via SMS when signing in.
                  </p>
                </div>
                <Button variant="outline">Setup</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Manage how you receive notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="text-lg font-medium">Email Notifications</h3>
              <div className="grid gap-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="security-alerts" defaultChecked />
                  <label htmlFor="security-alerts" className="text-sm font-medium leading-none">
                    Security alerts
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="account-activity" defaultChecked />
                  <label htmlFor="account-activity" className="text-sm font-medium leading-none">
                    Account activity
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="system-updates" defaultChecked />
                  <label htmlFor="system-updates" className="text-sm font-medium leading-none">
                    System updates
                  </label>
                </div>
              </div>

              <Separator className="my-4" />

              <h3 className="text-lg font-medium">Push Notifications</h3>
              <div className="grid gap-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="push-all" defaultChecked />
                  <label htmlFor="push-all" className="text-sm font-medium leading-none">
                    Allow push notifications
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="push-security" defaultChecked />
                  <label htmlFor="push-security" className="text-sm font-medium leading-none">
                    Security alerts
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="push-activity" defaultChecked />
                  <label htmlFor="push-activity" className="text-sm font-medium leading-none">
                    Account activity
                  </label>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save Preferences</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}