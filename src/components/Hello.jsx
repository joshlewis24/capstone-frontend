// src/components/Hello.js
import React, { useState, useEffect } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, User, Activity, Settings, Loader2, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Hello = () => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [userStats, setUserStats] = useState({
    loginTime: new Date().toLocaleString(),
    sessionDuration: '0 minutes'
  });
  const { user } = useAuth();

  useEffect(() => {
    const fetchHello = async () => {
      try {
        const response = await api.get('/api/hello');
        setMessage(response.data);
        
        // Simulate user stats
        const loginTime = new Date();
        setUserStats({
          loginTime: loginTime.toLocaleString(),
          sessionDuration: 'Active'
        });
      } catch (err) {
        setError('Failed to fetch protected data. Please try refreshing the page.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchHello();
  }, []);

  const refreshData = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const response = await api.get('/api/hello');
      setMessage(response.data);
    } catch (err) {
      setError('Failed to refresh data.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="flex items-center justify-center py-8">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
              <p className="text-gray-600">Loading dashboard...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome to your secure dashboard</p>
        </div>

        {/* Main Content Card */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-bold flex items-center justify-center space-x-2">
              <Shield className="w-6 h-6 text-green-600" />
              <span>Protected Area</span>
            </CardTitle>
            <CardDescription className="text-center">
              You have successfully authenticated and accessed the protected content
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            {message && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800 text-lg">
                  {message}
                </AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* User Info Card */}
              <Card className="border-blue-200 bg-blue-50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <User className="w-5 h-5 text-blue-600" />
                    <span>User Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Status:</span>
                      <span className="text-green-600 font-semibold">Authenticated</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Login Time:</span>
                      <span className="text-gray-900">{userStats.loginTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Session:</span>
                      <span className="text-gray-900">{userStats.sessionDuration}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Activity Card */}
              <Card className="border-purple-200 bg-purple-50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <Activity className="w-5 h-5 text-purple-600" />
                    <span>Recent Activity</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">Successfully logged in</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700">Accessed dashboard</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                      <span className="text-gray-700">Session active</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                onClick={refreshData}
                disabled={isLoading}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Activity className="h-4 w-4" />
                )}
                <span>Refresh Data</span>
              </Button>
              
              <Button
                variant="outline"
                className="flex items-center space-x-2"
                onClick={() => alert('Settings feature coming soon!')}
              >
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <Card className="bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200">
          <CardContent className="py-6">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">🔐 Security Notice</h3>
              <p className="text-sm text-gray-600 max-w-2xl mx-auto">
                Your session is protected with JWT tokens and automatic refresh mechanisms. 
                All API requests include proper authentication headers for secure communication.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Hello;