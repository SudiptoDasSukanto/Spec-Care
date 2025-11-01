import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TableInfo from "./TableInfo";
import useFetch from "@/API Handle/useFetch";

const History = () => {
  const userId = JSON.parse(localStorage.getItem('user')).id;
  const { data, loading } = useFetch(`/auth/paymentHistory/${userId}`);
  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-green-500"></div>
      </div>
  );
  return (
    <div className="min-h-[50vh]">
      <Tabs defaultValue="event" className="w-full md:px-20 px-10 my-10">
        <TabsList className="grid w-1/2 mx-auto grid-cols-2 mb-10">
          <TabsTrigger value="event">Event Payment</TabsTrigger>
          <TabsTrigger value="session">Session Payment</TabsTrigger>
        </TabsList>
        <TabsContent value="event">
          <TableInfo payments={data?.eventPayments} type="event" />
        </TabsContent>
        <TabsContent value="session">
          <TableInfo payments={data?.sessionPayments} type="session" />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default History;
