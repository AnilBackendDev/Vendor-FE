import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { Building2, Mail, Lock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();

        // Demo login logic
        if (email && password) {
            toast({
                title: "Login Successful",
                description: "Welcome back to VendorHub!",
            });
            navigate("/dashboard");
        } else {
            toast({
                title: "Error",
                description: "Please enter your credentials",
                variant: "destructive",
            });
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md p-8 backdrop-blur-sm bg-white/80 border-2 border-indigo-100">
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <div className="p-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full">
                            <Building2 className="w-10 h-10 text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                        Vendor Login
                    </h1>
                    <p className="text-gray-600">Welcome back to VendorHub</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <Input
                                id="email"
                                type="email"
                                placeholder="vendor@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="pl-10"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="pl-10"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex justify-between items-center">
                        <Button
                            type="button"
                            variant="link"
                            className="p-0 h-auto text-indigo-600"
                        >
                            Forgot Password?
                        </Button>
                    </div>

                    <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                    >
                        Sign In
                    </Button>

                    <div className="text-center text-sm text-gray-600">
                        Don't have an account?{" "}
                        <Button
                            type="button"
                            variant="link"
                            className="p-0 h-auto text-indigo-600"
                            onClick={() => navigate("/register")}
                        >
                            Sign up
                        </Button>
                    </div>
                </form>

                <div className="mt-6 pt-6 border-t">
                    <p className="text-center text-xs text-gray-500">
                        By logging in, you agree to our Terms of Service and Privacy Policy
                    </p>
                </div>
            </Card>
        </div>
    );
};

export default Login;
