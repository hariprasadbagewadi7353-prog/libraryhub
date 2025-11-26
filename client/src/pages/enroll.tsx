import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertStudentSchema, type InsertStudent, type SubscriptionPlan } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useLocation } from "wouter";

export default function Enroll() {
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "upi">("cash");
  const [upiId, setUpiId] = useState("");
  const { toast } = useToast();

  const { data: plans } = useQuery<SubscriptionPlan[]>({
    queryKey: ["/api/subscription-plans"],
  });

  const form = useForm<InsertStudent>({
    resolver: zodResolver(insertStudentSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      studentId: "",
      aadharNumber: "",
    },
  });

  const enrollMutation = useMutation({
    mutationFn: async (data: InsertStudent) => {
      if (!selectedPlan) throw new Error("Please select a plan");
      
      const studentRes = await apiRequest("POST", "/api/students", data);
      const student = await studentRes.json();

      await apiRequest("POST", "/api/enroll-student", {
        studentId: student.id,
        planId: selectedPlan,
        paymentMethod,
        upiId: paymentMethod === "upi" ? upiId : undefined,
      });

      return student;
    },
    onSuccess: (student) => {
      queryClient.invalidateQueries({ queryKey: ["/api/students"] });
      toast({
        title: "Enrollment Successful",
        description: "Payment received. Access to LMS granted.",
      });
      setLocation("/dashboard");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertStudent) => {
    enrollMutation.mutate(data);
  };

  const selectedPlanData = plans?.find(p => p.id === selectedPlan);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Enroll to Library</h1>
            <p className="text-muted-foreground mb-8">
              Add student details and select a membership plan
            </p>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="John Doe" data-testid="input-enroll-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="studentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Student ID</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="STU001" data-testid="input-enroll-studentid" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="seatNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Seat Number</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="A-101" data-testid="input-enroll-seat-number" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input {...field} type="email" placeholder="john@example.com" data-testid="input-enroll-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="+91 9876543210" data-testid="input-enroll-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="aadharNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Aadhar Number</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="1234 5678 9012" 
                          maxLength="14"
                          onChange={(e) => {
                            let value = e.target.value.replace(/\s/g, '');
                            if (value.length > 12) value = value.slice(0, 12);
                            const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
                            field.onChange(value);
                            e.target.value = formatted;
                          }}
                          data-testid="input-enroll-aadhar" 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div>
                  <Label className="text-base font-semibold mb-3 block">Select Plan</Label>
                  <Select value={selectedPlan} onValueChange={setSelectedPlan}>
                    <SelectTrigger data-testid="select-plan">
                      <SelectValue placeholder="Choose a membership plan" />
                    </SelectTrigger>
                    <SelectContent>
                      {plans?.map((plan) => (
                        <SelectItem key={plan.id} value={plan.id} data-testid={`plan-option-${plan.id}`}>
                          {plan.name} - ₹{plan.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedPlan && (
                  <div>
                    <Label className="text-base font-semibold mb-3 block">Payment Method</Label>
                    <Tabs value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as "cash" | "upi")}>
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="cash" data-testid="tab-enroll-cash">Cash</TabsTrigger>
                        <TabsTrigger value="upi" data-testid="tab-enroll-upi">UPI</TabsTrigger>
                      </TabsList>

                      <TabsContent value="cash" className="mt-4">
                        <Card className="p-4 bg-muted">
                          <p className="text-sm font-medium mb-2">Cash Payment</p>
                          <p className="text-xs text-muted-foreground">
                            Amount to collect: <span className="font-bold">₹{selectedPlanData?.price}</span>
                          </p>
                        </Card>
                      </TabsContent>

                      <TabsContent value="upi" className="mt-4">
                        <div className="space-y-2">
                          <Label htmlFor="upi-id" className="text-sm">UPI ID (Optional)</Label>
                          <Input
                            id="upi-id"
                            placeholder="student@upi"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            data-testid="input-enroll-upi"
                          />
                          <p className="text-xs text-muted-foreground">
                            Amount: <span className="font-bold">₹{selectedPlanData?.price}</span>
                          </p>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={enrollMutation.isPending || !selectedPlan}
                  data-testid="button-enroll-submit"
                >
                  {enrollMutation.isPending ? "Processing..." : "Complete Enrollment"}
                </Button>
              </form>
            </Form>
          </div>

          <div>
            {selectedPlanData && (
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Plan</p>
                    <p className="text-lg font-semibold">{selectedPlanData.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="text-lg font-semibold">
                      {selectedPlanData.duration === 1 ? "1 Month" : selectedPlanData.duration === 12 ? "1 Year" : `${selectedPlanData.duration} Months`}
                    </p>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Total Amount</span>
                      <span className="text-2xl font-bold">₹{selectedPlanData.price}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Features</p>
                    <ul className="mt-2 space-y-1">
                      {selectedPlanData.features.map((feature, idx) => (
                        <li key={idx} className="text-sm">✓ {feature}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
