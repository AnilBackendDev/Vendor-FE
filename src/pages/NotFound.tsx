import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            <div className="text-center space-y-6">
                <h1 className="text-9xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    404
                </h1>
                <h2 className="text-3xl font-semibold text-gray-800">Page Not Found</h2>
                <p className="text-gray-600 max-w-md mx-auto">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <Button
                    onClick={() => navigate("/")}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                >
                    <Home className="w-4 h-4 mr-2" />
                    Back to Home
                </Button>
            </div>
        </div>
    );
};

export default NotFound;
