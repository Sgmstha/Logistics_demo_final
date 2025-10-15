"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Truck,
  Package,
  MapPin,
  Clock,
  CheckCircle,
  LogOut,
  Navigation,
  Phone,
  AlertTriangle,
  Calendar,
  Camera,
  DollarSign,
  TrendingUp,
  Award,
  MessageSquare,
  BarChart3,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export function EmployeeDashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("tasks")

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const myTasks = [
    {
      id: "TASK-001",
      type: "delivery",
      title: "Deliver Package to Thamel Office",
      address: "Thamel Marg, Kathmandu 44600",
      customer: "Everest Corporation",
      phone: "+977 1-4700123",
      priority: "high",
      deadline: "Today, 3:00 PM",
      status: "in-progress",
      distance: "3.5 km",
      payment: "NPR 1,500",
      items: 3,
    },
    {
      id: "TASK-002",
      type: "pickup",
      title: "Pickup Shipment from Warehouse",
      address: "Balaju Industrial Area, Kathmandu 44600",
      customer: "Nepal Logistics Pvt. Ltd.",
      phone: "+977 1-4350789",
      priority: "medium",
      deadline: "Today, 5:00 PM",
      status: "pending",
      distance: "8.2 km",
      payment: "NPR 1,200",
      items: 5,
    },
    {
      id: "TASK-003",
      type: "delivery",
      title: "Express Delivery - Medical Supplies",
      address: "Patan Hospital Road, Lalitpur 44700",
      customer: "Patan Medical Center",
      phone: "+977 1-5522266",
      priority: "urgent",
      deadline: "Today, 1:00 PM",
      status: "pending",
      distance: "6.8 km",
      payment: "NPR 2,200",
      items: 2,
    },
  ]

  const completedTasks = [
    {
      id: "TASK-098",
      title: "Package Delivery - Tech Equipment",
      address: "Durbarmarg, Kathmandu 44600",
      completedAt: "10:30 AM",
      rating: 5,
      payment: "NPR 1,400",
    },
    {
      id: "TASK-097",
      title: "Document Pickup",
      address: "Putalisadak, Kathmandu 44600",
      completedAt: "9:15 AM",
      rating: 5,
      payment: "NPR 950",
    },
    {
      id: "TASK-096",
      title: "Furniture Delivery",
      address: "Jawalakhel, Lalitpur 44700",
      completedAt: "8:00 AM",
      rating: 4,
      payment: "NPR 1,850",
    },
  ]

  const todayStats = {
    completed: 12,
    pending: 3,
    distance: "87 km",
    earnings: "NPR 8,350",
  }

  const performanceMetrics = {
    weeklyEarnings: "NPR 42,500",
    monthlyEarnings: "NPR 165,000",
    avgRating: 4.8,
    totalDeliveries: 847,
    onTimeRate: 96,
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent":
        return (
          <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/20">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Urgent
          </Badge>
        )
      case "high":
        return (
          <Badge className="bg-orange-500/10 text-orange-500 hover:bg-orange-500/20 border-orange-500/20">High</Badge>
        )
      case "medium":
        return (
          <Badge className="bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 border-yellow-500/20">Medium</Badge>
        )
      default:
        return <Badge variant="outline">Low</Badge>
    }
  }

  const getTaskIcon = (type: string) => {
    return type === "delivery" ? (
      <Package className="h-4 w-4 text-primary" />
    ) : (
      <Truck className="h-4 w-4 text-primary" />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Truck className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold">Employee Portal</h1>
                <p className="text-sm text-muted-foreground">Welcome, {user?.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon">
                <MessageSquare className="h-4 w-4" />
              </Button>
              {/* Theme Toggle Button */}
              <ThemeToggle />
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Today's Stats */}
        <div className="grid gap-4 md:grid-cols-4 mb-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Completed Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500">{todayStats.completed}</div>
              <p className="text-xs text-muted-foreground mt-1">+3 from yesterday</p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-500">{todayStats.pending}</div>
              <p className="text-xs text-muted-foreground mt-1">Due today</p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Distance Covered</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{todayStats.distance}</div>
              <p className="text-xs text-muted-foreground mt-1">Total today</p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Today's Earnings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{todayStats.earnings}</div>
              <p className="text-xs text-muted-foreground mt-1">+NPR 1,500 from last task</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="tasks">My Tasks</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
          </TabsList>

          <TabsContent value="tasks" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Active Tasks
                </CardTitle>
                <CardDescription>Your current assignments and deliveries</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {myTasks.map((task) => (
                  <Card key={task.id} className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center gap-2">
                            {getTaskIcon(task.type)}
                            <CardTitle className="text-base">{task.title}</CardTitle>
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant="outline" className="font-mono text-xs">
                              {task.id}
                            </Badge>
                            {getPriorityBadge(task.priority)}
                            <Badge
                              variant="outline"
                              className={
                                task.status === "in-progress" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" : ""
                              }
                            >
                              {task.status === "in-progress" ? "In Progress" : "Pending"}
                            </Badge>
                          </div>
                        </div>
                        <Badge className="bg-primary/10 text-primary border-primary/20 text-base font-bold">
                          {task.payment}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{task.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <span className="text-muted-foreground">
                            {task.customer} - {task.phone}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <span className="text-muted-foreground">Deadline: {task.deadline}</span>
                        </div>
                        <div className="flex items-center gap-4 pt-2">
                          <div className="flex items-center gap-1 text-xs">
                            <Navigation className="h-3 w-3 text-muted-foreground" />
                            <span className="text-muted-foreground">{task.distance}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs">
                            <Package className="h-3 w-3 text-muted-foreground" />
                            <span className="text-muted-foreground">{task.items} items</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          <Navigation className="h-4 w-4 mr-2" />
                          Navigate
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="hover:bg-primary hover:text-primary-foreground bg-transparent"
                        >
                          <Phone className="h-4 w-4 mr-2" />
                          Call
                        </Button>
                        {task.status === "in-progress" ? (
                          <>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white hover:border-green-500 bg-transparent"
                            >
                              <Camera className="h-4 w-4 mr-2" />
                              Photo
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white hover:border-green-500 bg-transparent"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Complete
                            </Button>
                          </>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            className="col-span-2 hover:bg-primary hover:text-primary-foreground bg-transparent"
                          >
                            Start Task
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Completed Tasks
                </CardTitle>
                <CardDescription>Tasks you've completed today</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {completedTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <p className="font-medium">{task.title}</p>
                        <Badge className="bg-green-500/10 text-green-500 border-green-500/20 ml-2">
                          {task.payment}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{task.address}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Completed at {task.completedAt}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < task.rating ? "text-primary" : "text-muted"}>
                            ★
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Customer Rating</p>
                    </div>
                  </div>
                ))}
                <div className="text-center py-8 bg-muted/30 rounded-lg">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
                  <p className="text-sm font-medium">Great work!</p>
                  <p className="text-sm text-muted-foreground">You've completed {todayStats.completed} tasks today</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    Weekly Earnings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">{performanceMetrics.weeklyEarnings}</div>
                  <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +12% from last week
                  </p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    Monthly Earnings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">{performanceMetrics.monthlyEarnings}</div>
                  <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +8% from last month
                  </p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    Average Rating
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold flex items-center gap-2">
                    <span className="text-primary">★</span>
                    {performanceMetrics.avgRating}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Based on {performanceMetrics.totalDeliveries} deliveries
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Performance Metrics
                </CardTitle>
                <CardDescription>Your performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">On-Time Delivery Rate</span>
                    <span className="font-medium">{performanceMetrics.onTimeRate}%</span>
                  </div>
                  <Progress value={performanceMetrics.onTimeRate} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Customer Satisfaction</span>
                    <span className="font-medium">{performanceMetrics.avgRating}/5.0</span>
                  </div>
                  <Progress value={(performanceMetrics.avgRating / 5) * 100} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total Deliveries</span>
                    <span className="font-medium">{performanceMetrics.totalDeliveries}</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Earnings Breakdown
                </CardTitle>
                <CardDescription>Last 7 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { day: "Monday", amount: "NPR 6,300", tasks: 8 },
                    { day: "Tuesday", amount: "NPR 7,150", tasks: 9 },
                    { day: "Wednesday", amount: "NPR 5,600", tasks: 7 },
                    { day: "Thursday", amount: "NPR 6,650", tasks: 8 },
                    { day: "Friday", amount: "NPR 7,500", tasks: 10 },
                    { day: "Saturday", amount: "NPR 4,950", tasks: 6 },
                    { day: "Sunday", amount: "NPR 4,250", tasks: 5 },
                  ].map((day, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <span className="text-sm font-medium">{day.day}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-muted-foreground">{day.tasks} tasks</span>
                        <span className="text-sm font-bold text-primary">{day.amount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Weekly Schedule
                </CardTitle>
                <CardDescription>Your upcoming shifts and assignments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { day: "Monday", date: "Jan 15", shift: "8:00 AM - 5:00 PM", tasks: 15, status: "confirmed" },
                  { day: "Tuesday", date: "Jan 16", shift: "8:00 AM - 5:00 PM", tasks: 12, status: "confirmed" },
                  { day: "Wednesday", date: "Jan 17", shift: "8:00 AM - 5:00 PM", tasks: 14, status: "confirmed" },
                  { day: "Thursday", date: "Jan 18", shift: "8:00 AM - 5:00 PM", tasks: 13, status: "confirmed" },
                  { day: "Friday", date: "Jan 19", shift: "8:00 AM - 5:00 PM", tasks: 11, status: "confirmed" },
                  { day: "Saturday", date: "Jan 20", shift: "9:00 AM - 2:00 PM", tasks: 6, status: "pending" },
                ].map((schedule, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{schedule.day}</p>
                        <Badge
                          variant="outline"
                          className={
                            schedule.status === "confirmed"
                              ? "bg-green-500/10 text-green-500 border-green-500/20"
                              : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                          }
                        >
                          {schedule.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{schedule.date}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{schedule.shift}</p>
                      <p className="text-xs text-muted-foreground">{schedule.tasks} tasks scheduled</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="hover:bg-primary hover:text-primary-foreground bg-transparent"
                    >
                      View Details
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
