import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Package, FileText, DollarSign, TrendingUp, Users, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

const VendorDashboard = () => {
    const navigate = useNavigate();

    const stats = [
        { label: "Total Orders", value: "142", icon: Package, color: "text-blue-600" },
        { label: "Pending Orders", value: "23", icon: FileText, color: "text-yellow-600" },
        { label: "Revenue (MTD)", value: "$12,450", icon: DollarSign, color: "text-green-600" },
        { label: "Growth", value: "+18%", icon: TrendingUp, color: "text-purple-600" },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        Vendor Dashboard
                    </h1>
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon">
                            <Bell className="w-5 h-5" />
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => navigate("/")}
                        >
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                {/* Welcome Section */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">Welcome back, Vendor!</h2>
                    <p className="text-gray-600">Here's what's happening with your business today</p>
                </div>

                {/* Stats Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-3 rounded-lg bg-gray-50 ${stat.color}`}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                            </div>
                            <div className="text-2xl font-bold mb-1">{stat.value}</div>
                            <div className="text-sm text-gray-600">{stat.label}</div>
                        </Card>
                    ))}
                </div>

                {/* Quick Actions */}
                <Card className="p-6 mb-8">
                    <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        <Button className="h-20 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                            <Package className="w-5 h-5 mr-2" />
                            View Orders
                        </Button>
                        <Button className="h-20 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                            <FileText className="w-5 h-5 mr-2" />
                            Manage Services
                        </Button>
                        <Button className="h-20 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                            <Users className="w-5 h-5 mr-2" />
                            Customer Support
                        </Button>
                    </div>
                </Card>

                {/* Recent Activity */}
                <Card className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Recent Orders</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((order) => (
                            <div key={order} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                <div>
                                    <div className="font-semibold">Order #{1000 + order}</div>
                                    <div className="text-sm text-gray-600">Service: Professional Services</div>
                                </div>
                                <div className="text-right">
                                    <div className="font-semibold text-green-600">$450.00</div>
                                    <div className="text-sm text-gray-600">2 hours ago</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default VendorDashboard;
