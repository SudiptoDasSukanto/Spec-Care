import useFetch from "@/API Handle/useFetch";
import Loading from "@/component/Loading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, BookOpen, Users, BriefcaseMedical } from "lucide-react";
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function DashboardStats() {
  const { data: stats, loading } = useFetch('/auth/allStat');
  const {data: income, loading: incomeLoading} = useFetch(`/auth/last7days-income`);
  const {data: dailyUserData, loading: userLoading} = useFetch(`/auth/activitiesLast7Days`);
  
  const iconList = [
    Calendar,
    BookOpen,
    BriefcaseMedical,
    Users,
  ];

  if (loading || incomeLoading || userLoading) return <Loading />;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard Statistics</h1>
      
      {/* Top row: Stat cards */}
      <div className="grid gap-6 md:grid-cols-4 mb-8">
        {stats?.map((stat, index) => (
          <Card key={index} className="shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              {React.createElement(iconList[index], {
                className: "h-8 w-8 text-green-500",
              })}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stat.value.toLocaleString()}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {/* Bar chart: Income data */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Revenue from Last 7 Days</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={income}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => new Date(value).toLocaleDateString()}
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Income']}
                />
                <Bar dataKey="totalIncome" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      {/* Bottom row: Daily users graph */}
      <Card className="w-full mb-8">
        <CardHeader>
          <CardTitle>Daily Active Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={dailyUserData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => new Date(value).toLocaleDateString()}
                  formatter={(value) => [`${value} users`, 'Daily Users']}
                />
                <Line type="monotone" dataKey="uniqueLogins" stroke="#0f766e"  activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
