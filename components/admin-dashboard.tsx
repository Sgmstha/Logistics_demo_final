"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Truck,
  Package,
  Users,
  TrendingUp,
  MapPin,
  Clock,
  AlertCircle,
  CheckCircle,
  LogOut,
  BarChart3,
  Settings,
  Search,
  Filter,
  Download,
  Bell,
  Map,
  UserCircle,
  Activity,
  DollarSign,
  Navigation,
  Phone,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function AdminDashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedShipment, setSelectedShipment] = useState<any>(null)

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const stats = [
    {
      title: "Active Shipments",
      value: "1,284",
      change: "+12.5%",
      icon: Truck,
      trend: "up",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Total Deliveries",
      value: "8,492",
      change: "+8.2%",
      icon: Package,
      trend: "up",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Active Drivers",
      value: "156",
      change: "+3.1%",
      icon: Users,
      trend: "up",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Revenue",
      value: "NPR 485K",
      change: "+15.3%",
      icon: DollarSign,
      trend: "up",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ]

  const recentShipments = [
    {
      id: "SH-2024-001",
      origin: "Kathmandu, Bagmati",
      destination: "Pokhara, Gandaki",
      status: "in-transit",
      driver: "Rajesh Thapa",
      driverId: "DRV-001",
      eta: "2 hours",
      progress: 65,
      weight: "1,200 kg",
      value: "NPR 45,000",
      customer: "Himalayan Traders Pvt. Ltd.",
      phone: "+977 1-4123456",
    },
    {
      id: "SH-2024-002",
      origin: "Biratnagar, Koshi",
      destination: "Kathmandu, Bagmati",
      status: "delivered",
      driver: "Sita Gurung",
      driverId: "DRV-002",
      eta: "Completed",
      progress: 100,
      weight: "850 kg",
      value: "NPR 32,500",
      customer: "Nepal Trade Center",
      phone: "+977 21-525678",
    },
    {
      id: "SH-2024-003",
      origin: "Lalitpur, Bagmati",
      destination: "Butwal, Lumbini",
      status: "pending",
      driver: "Bikash Shrestha",
      driverId: "DRV-003",
      eta: "8 hours",
      progress: 0,
      weight: "1,500 kg",
      value: "NPR 58,000",
      customer: "Lumbini Distributors",
      phone: "+977 71-540123",
    },
    {
      id: "SH-2024-004",
      origin: "Bhaktapur, Bagmati",
      destination: "Dharan, Koshi",
      status: "in-transit",
      driver: "Anita Rai",
      driverId: "DRV-004",
      eta: "4 hours",
      progress: 45,
      weight: "950 kg",
      value: "NPR 35,000",
      customer: "Eastern Supplies Co.",
      phone: "+977 25-520789",
    },
    {
      id: "SH-2024-005",
      origin: "Hetauda, Bagmati",
      destination: "Nepalgunj, Lumbini",
      status: "delayed",
      driver: "Ramesh Tamang",
      driverId: "DRV-005",
      eta: "Delayed",
      progress: 30,
      weight: "1,300 kg",
      value: "NPR 42,000",
      customer: "Western Nepal Traders",
      phone: "+977 81-550234",
    },
  ]

  const drivers = [
    {
      id: "DRV-001",
      name: "Rajesh Thapa",
      status: "active",
      currentLocation: "Mugling, Gandaki",
      deliveries: 847,
      rating: 4.9,
      vehicle: "Truck #T-101",
      phone: "+977 98-12345678",
    },
    {
      id: "DRV-002",
      name: "Sita Gurung",
      status: "active",
      currentLocation: "Kathmandu, Bagmati",
      deliveries: 923,
      rating: 4.8,
      vehicle: "Truck #T-102",
      phone: "+977 98-23456789",
    },
    {
      id: "DRV-003",
      name: "Bikash Shrestha",
      status: "available",
      currentLocation: "Lalitpur, Bagmati",
      deliveries: 756,
      rating: 4.7,
      vehicle: "Truck #T-103",
      phone: "+977 98-34567890",
    },
    {
      id: "DRV-004",
      name: "Anita Rai",
      status: "active",
      currentLocation: "Itahari, Koshi",
      deliveries: 891,
      rating: 4.9,
      vehicle: "Truck #T-104",
      phone: "+977 98-45678901",
    },
    {
      id: "DRV-005",
      name: "Ramesh Tamang",
      status: "offline",
      currentLocation: "Hetauda, Bagmati",
      deliveries: 634,
      rating: 4.6,
      vehicle: "Truck #T-105",
      phone: "+977 98-56789012",
    },
  ]

  const alerts = [
    {
      id: 1,
      type: "warning",
      message: "Shipment SH-2024-005 is delayed due to weather conditions",
      time: "15 min ago",
    },
    {
      id: 2,
      type: "info",
      message: "New driver onboarding scheduled for tomorrow",
      time: "1 hour ago",
    },
    {
      id: 3,
      type: "success",
      message: "Monthly delivery target achieved (102%)",
      time: "2 hours ago",
    },
    {
      id: 4,
      type: "warning",
      message: "Vehicle T-103 requires maintenance check",
      time: "3 hours ago",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered":
        return (
          <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20">
            <CheckCircle className="h-3 w-3 mr-1" />
            Delivered
          </Badge>
        )
      case "in-transit":
        return (
          <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border-blue-500/20">
            <Truck className="h-3 w-3 mr-1" />
            In Transit
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 border-yellow-500/20">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        )
      case "delayed":
        return (
          <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/20">
            <AlertCircle className="h-3 w-3 mr-1" />
            Delayed
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getDriverStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20">
            <Activity className="h-3 w-3 mr-1" />
            Active
          </Badge>
        )
      case "available":
        return <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border-blue-500/20">Available</Badge>
      case "offline":
        return <Badge className="bg-gray-500/10 text-gray-500 hover:bg-gray-500/20 border-gray-500/20">Offline</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredShipments = recentShipments.filter((shipment) => {
    const matchesSearch =
      shipment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.destination.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || shipment.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Truck className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold">LogiTrack Admin</h1>
                <p className="text-sm text-muted-foreground">Welcome back, {user?.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" className="relative bg-transparent">
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center">
                  3
                </span>
              </Button>
              {/* Theme toggle button */}
              <ThemeToggle />
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="shipments">Shipments</TabsTrigger>
            <TabsTrigger value="drivers">Drivers</TabsTrigger>
            <TabsTrigger value="map">Live Map</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                      <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stat.value}</div>
                    <p className="text-xs text-primary mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      <span className="font-medium">{stat.change}</span> from last month
                    </p>
                  </CardContent>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 to-primary"></div>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-primary" />
                    Recent Alerts
                  </CardTitle>
                  <CardDescription>Important notifications and updates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border hover:bg-muted transition-colors"
                    >
                      <div
                        className={`p-1 rounded-full ${
                          alert.type === "warning"
                            ? "bg-yellow-500/10"
                            : alert.type === "success"
                              ? "bg-green-500/10"
                              : "bg-blue-500/10"
                        }`}
                      >
                        <AlertCircle
                          className={`h-4 w-4 ${
                            alert.type === "warning"
                              ? "text-yellow-500"
                              : alert.type === "success"
                                ? "text-green-500"
                                : "text-blue-500"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">{alert.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    Quick Actions
                  </CardTitle>
                  <CardDescription>Common administrative tasks</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3">
                  <Button
                    className="w-full justify-start hover:bg-primary hover:text-primary-foreground bg-transparent"
                    variant="outline"
                  >
                    <Package className="h-4 w-4 mr-2" />
                    Create New Shipment
                  </Button>
                  <Button
                    className="w-full justify-start hover:bg-primary hover:text-primary-foreground bg-transparent"
                    variant="outline"
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Add New Driver
                  </Button>
                  <Button
                    className="w-full justify-start hover:bg-primary hover:text-primary-foreground bg-transparent"
                    variant="outline"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Reports
                  </Button>
                  <Button
                    className="w-full justify-start hover:bg-primary hover:text-primary-foreground bg-transparent"
                    variant="outline"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Full Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Recent Shipments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Recent Shipments
                </CardTitle>
                <CardDescription>Latest shipment activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentShipments.slice(0, 3).map((shipment) => (
                    <div
                      key={shipment.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedShipment(shipment)}
                    >
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-mono text-sm font-medium">{shipment.id}</p>
                          {getStatusBadge(shipment.status)}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>
                            {shipment.origin} → {shipment.destination}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">Driver: {shipment.driver}</p>
                        {shipment.status === "in-transit" && (
                          <div className="mt-2">
                            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary transition-all duration-500"
                                style={{ width: `${shipment.progress}%` }}
                              ></div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">{shipment.progress}% complete</p>
                          </div>
                        )}
                      </div>
                      <div className="text-right ml-4">
                        <p className="text-sm font-medium">ETA</p>
                        <p className="text-xs text-muted-foreground">{shipment.eta}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="shipments" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="h-5 w-5 text-primary" />
                      All Shipments
                    </CardTitle>
                    <CardDescription>Manage and track all shipments</CardDescription>
                  </div>
                  <Button>
                    <Package className="h-4 w-4 mr-2" />
                    New Shipment
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by ID, driver, location..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[180px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in-transit">In Transit</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="delayed">Delayed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>

                <div className="space-y-3">
                  {filteredShipments.map((shipment) => (
                    <Dialog key={shipment.id}>
                      <DialogTrigger asChild>
                        <div className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-mono text-sm font-medium">{shipment.id}</p>
                              {getStatusBadge(shipment.status)}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              <span>
                                {shipment.origin} → {shipment.destination}
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground">Driver: {shipment.driver}</p>
                            {shipment.status === "in-transit" && (
                              <div className="mt-2">
                                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-primary transition-all duration-500"
                                    style={{ width: `${shipment.progress}%` }}
                                  ></div>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">{shipment.progress}% complete</p>
                              </div>
                            )}
                          </div>
                          <div className="text-right mr-4">
                            <p className="text-sm font-medium">ETA</p>
                            <p className="text-xs text-muted-foreground">{shipment.eta}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            className="hover:bg-primary hover:text-primary-foreground bg-transparent"
                          >
                            View Details
                          </Button>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <Package className="h-5 w-5 text-primary" />
                            Shipment Details - {shipment.id}
                          </DialogTitle>
                          <DialogDescription>Complete information about this shipment</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-muted-foreground">Status</p>
                              {getStatusBadge(shipment.status)}
                            </div>
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-muted-foreground">ETA</p>
                              <p className="text-sm">{shipment.eta}</p>
                            </div>
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-muted-foreground">Origin</p>
                              <p className="text-sm flex items-center gap-2">
                                <MapPin className="h-3 w-3" />
                                {shipment.origin}
                              </p>
                            </div>
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-muted-foreground">Destination</p>
                              <p className="text-sm flex items-center gap-2">
                                <MapPin className="h-3 w-3" />
                                {shipment.destination}
                              </p>
                            </div>
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-muted-foreground">Driver</p>
                              <p className="text-sm">{shipment.driver}</p>
                              <p className="text-xs text-muted-foreground">{shipment.driverId}</p>
                            </div>
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-muted-foreground">Customer</p>
                              <p className="text-sm">{shipment.customer}</p>
                              <p className="text-xs text-muted-foreground">{shipment.phone}</p>
                            </div>
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-muted-foreground">Weight</p>
                              <p className="text-sm">{shipment.weight}</p>
                            </div>
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-muted-foreground">Shipment Value</p>
                              <p className="text-sm font-bold text-primary">{shipment.value}</p>
                            </div>
                          </div>
                          {shipment.status === "in-transit" && (
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-muted-foreground">Progress</p>
                              <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-primary transition-all duration-500"
                                  style={{ width: `${shipment.progress}%` }}
                                ></div>
                              </div>
                              <p className="text-xs text-muted-foreground">{shipment.progress}% complete</p>
                            </div>
                          )}
                          <div className="flex gap-2 pt-4">
                            <Button className="flex-1">
                              <Navigation className="h-4 w-4 mr-2" />
                              Track on Map
                            </Button>
                            <Button variant="outline" className="flex-1 bg-transparent">
                              <Phone className="h-4 w-4 mr-2" />
                              Contact Driver
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="drivers" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Driver Management
                    </CardTitle>
                    <CardDescription>Monitor and manage your driver fleet</CardDescription>
                  </div>
                  <Button>
                    <Users className="h-4 w-4 mr-2" />
                    Add Driver
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {drivers.map((driver) => (
                    <Card key={driver.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-primary/10">
                              <UserCircle className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-base">{driver.name}</CardTitle>
                              <p className="text-xs text-muted-foreground">{driver.id}</p>
                            </div>
                          </div>
                          {getDriverStatusBadge(driver.status)}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-muted-foreground">Current Location</p>
                            <p className="font-medium flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {driver.currentLocation}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Vehicle</p>
                            <p className="font-medium">{driver.vehicle}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Total Deliveries</p>
                            <p className="font-medium">{driver.deliveries}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Rating</p>
                            <p className="font-medium flex items-center gap-1">
                              <span className="text-primary">★</span>
                              {driver.rating}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2 pt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 hover:bg-primary hover:text-primary-foreground bg-transparent"
                          >
                            <Phone className="h-3 w-3 mr-2" />
                            Call
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 hover:bg-primary hover:text-primary-foreground bg-transparent"
                          >
                            <MapPin className="h-3 w-3 mr-2" />
                            Track
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="map" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="h-5 w-5 text-primary" />
                  Live Tracking Map
                </CardTitle>
                <CardDescription>Real-time location of all active shipments and drivers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10"></div>
                  <div className="relative z-10 text-center space-y-2">
                    <Map className="h-16 w-16 text-primary mx-auto" />
                    <p className="text-lg font-medium">Interactive Map View</p>
                    <p className="text-sm text-muted-foreground max-w-md">
                      Real-time GPS tracking of all vehicles and shipments would be displayed here with interactive
                      markers and route visualization
                    </p>
                  </div>
                  {/* Simulated map markers */}
                  <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                </div>
                <div className="grid gap-4 md:grid-cols-3 mt-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">In Transit</p>
                          <p className="text-2xl font-bold">8</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">Available</p>
                          <p className="text-2xl font-bold">12</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-primary rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">Total Fleet</p>
                          <p className="text-2xl font-bold">156</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Performance Metrics
                  </CardTitle>
                  <CardDescription>Key performance indicators</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">On-Time Delivery Rate</span>
                      <span className="font-medium">94.2%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[94.2%] bg-gradient-to-r from-primary to-primary/80"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Customer Satisfaction</span>
                      <span className="font-medium">4.8/5.0</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[96%] bg-gradient-to-r from-green-500 to-green-400"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Fleet Utilization</span>
                      <span className="font-medium">87.5%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[87.5%] bg-gradient-to-r from-blue-500 to-blue-400"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Driver Efficiency</span>
                      <span className="font-medium">91.3%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[91.3%] bg-gradient-to-r from-purple-500 to-purple-400"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Monthly Overview
                  </CardTitle>
                  <CardDescription>Current month statistics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-muted/50 to-muted/30 border border-border">
                    <span className="text-sm text-muted-foreground">Total Shipments</span>
                    <span className="text-lg font-bold">2,847</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-green-500/10 to-green-500/5 border border-green-500/20">
                    <span className="text-sm text-muted-foreground">Completed</span>
                    <span className="text-lg font-bold text-green-500">2,684</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-blue-500/10 to-blue-500/5 border border-blue-500/20">
                    <span className="text-sm text-muted-foreground">In Progress</span>
                    <span className="text-lg font-bold text-blue-500">142</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-red-500/10 to-red-500/5 border border-red-500/20">
                    <span className="text-sm text-muted-foreground">Delayed</span>
                    <span className="text-lg font-bold text-red-500">21</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  Revenue Trends
                </CardTitle>
                <CardDescription>Monthly revenue over the past 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-end justify-between gap-2">
                  {[
                    { month: "Jul", value: "305K", height: 60 },
                    { month: "Aug", value: "375K", height: 73 },
                    { month: "Sep", value: "332K", height: 65 },
                    { month: "Oct", value: "418K", height: 82 },
                    { month: "Nov", value: "456K", height: 89 },
                    { month: "Dec", value: "485K", height: 95 },
                  ].map((data, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full flex flex-col items-center">
                        <span className="text-xs font-medium mb-1">NPR {data.value}</span>
                        <div
                          className="w-full bg-gradient-to-t from-primary to-primary/60 rounded-t-lg transition-all duration-500 hover:from-primary/80 hover:to-primary/40"
                          style={{ height: `${data.height}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-muted-foreground">{data.month}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
