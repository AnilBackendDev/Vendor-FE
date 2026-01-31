import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Building2, Package, FileText, TrendingUp, Shield, Users } from "lucide-react";

const Index = () => {
    const navigate = useNavigate();

    const features = [
        {
            icon: Package,
            title: "Service Management",
            description: "Manage your services and offerings efficiently"
        },
        {
            icon: FileText,
            title: "Order Tracking",
            description: "Track and manage all your orders in one place"
        },
        {
            icon: TrendingUp,
            title: "Performance Analytics",
            description: "Get insights into your business performance"
        },
        {
            icon: Shield,
            title: "Secure Platform",
            description: "Enterprise-grade security for your data"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <Building2 className="w-8 h-8 text-indigo-600" />
                        <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            VendorHub
                        </span>
                    </div>
                    <div className="flex gap-4">
                        <Button variant="ghost" onClick={() => navigate("/login")}>
                            Login
                        </Button>
                        <Button
                            onClick={() => navigate("/register")}
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                        >
                            Get Started
                        </Button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="container mx-auto px-4 py-20 text-center">
                <div className="max-w-4xl mx-auto space-y-6">
                    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                        Streamline Your Vendor Operations
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Manage services, track orders, and grow your business with our comprehensive vendor management platform
                    </p>
                    <div className="flex gap-4 justify-center pt-6">
                        <Button
                            size="lg"
                            onClick={() => navigate("/register")}
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-lg px-8"
                        >
                            Sign Up Now
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            onClick={() => navigate("/login")}
                            className="text-lg px-8 border-indigo-300 hover:bg-indigo-50"
                        >
                            Login
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-center mb-12">
                    Everything You Need to Succeed
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <Card
                            key={index}
                            className="p-6 hover:shadow-xl transition-shadow border-2 border-transparent hover:border-indigo-200"
                        >
                            <feature.icon className="w-12 h-12 text-indigo-600 mb-4" />
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section className="container mx-auto px-4 py-16">
                <Card className="p-12 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold mb-2">10,000+</div>
                            <div className="text-indigo-100">Active Vendors</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold mb-2">1M+</div>
                            <div className="text-indigo-100">Orders Processed</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold mb-2">99.9%</div>
                            <div className="text-indigo-100">Uptime</div>
                        </div>
                    </div>
                </Card>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-4 py-16 text-center">
                <div className="max-w-3xl mx-auto space-y-6">
                    <h2 className="text-4xl font-bold">Ready to Get Started?</h2>
                    <p className="text-xl text-gray-600">
                        Join thousands of vendors who trust our platform
                    </p>
                    <Button
                        size="lg"
                        onClick={() => navigate("/register")}
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-lg px-12"
                    >
                        Create Your Account
                    </Button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-8 mt-16">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-gray-400">
                        © 2026 VendorHub - QuickOnboardAI. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Index;
