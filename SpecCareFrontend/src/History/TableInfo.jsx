import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download, ChevronUp, ChevronDown } from "lucide-react";
import handleDownloadPDF from "./handleDownloadPDF";
import ReviewModal from "./AddReview";

function SortableTableHeader({ children, sortKey, currentSort, onSort }) {
  return (
    <TableHead className="cursor-pointer" onClick={() => onSort(sortKey)}>
      <div className="flex items-center">
        {children}
        {currentSort.key === sortKey &&
          (currentSort.direction === "asc" ? (
            <ChevronUp className="ml-2 h-4 w-4" />
          ) : (
            <ChevronDown className="ml-2 h-4 w-4" />
          ))}
      </div>
    </TableHead>
  );
}

const TableInfo = ({ payments, type }) => {
  const [sort, setSort] = useState({ key: "date", direction: "desc" });
  const user = JSON.parse(localStorage.getItem("user"));
  const [open, setOpen] = useState(false)
  const [paymentId, setPaymentId]= useState(null);
  const userName = user.firstName + " " + user.lastName;
  const getTimeForamte = (date) => {
    if (!date) return "";
    return new Date(date).toDateString();
  };
  const handleSort = (key) => {
    setSort((prevSort) => ({
      key,
      direction:
        prevSort.key === key && prevSort.direction === "asc" ? "desc" : "asc",
    }));
  };

  const sortedPayments = [...payments].sort((a, b) => {
    if (a[sort.key] < b[sort.key]) return sort.direction === "asc" ? -1 : 1;
    if (a[sort.key] > b[sort.key]) return sort.direction === "asc" ? 1 : -1;
    return 0;
  });
  const handleAddReview  = (id)=>{
    setPaymentId(id);
    setOpen(true);
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <SortableTableHeader
            sortKey="transactionId"
            currentSort={sort}
            onSort={handleSort}
          >
            Transaction ID
          </SortableTableHeader>
          <SortableTableHeader
            sortKey={type === "event" ? "eventName" : "therapistName"}
            currentSort={sort}
            onSort={handleSort}
          >
            {type === "event" ? "Event Name" : "Therapist Name"}
          </SortableTableHeader>
          <SortableTableHeader
            sortKey="date"
            currentSort={sort}
            onSort={handleSort}
          >
            Date
          </SortableTableHeader>
          <SortableTableHeader
            sortKey="amount"
            currentSort={sort}
            onSort={handleSort}
          >
            Amount
          </SortableTableHeader>
          <SortableTableHeader
            sortKey="status"
            currentSort={sort}
            onSort={handleSort}
          >
            Status
          </SortableTableHeader>
          <TableHead>Receipt</TableHead>
          {type != "event" && (
            <SortableTableHeader
              sortKey={"reviewDone"}
              currentSort={sort}
              onSort={handleSort}
            >
              Review
            </SortableTableHeader>
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedPayments.map((payment) => (
          <TableRow key={payment.transactionId}>
            <TableCell className="font-medium">
              #{payment.transactionId.slice(0, 15)}
            </TableCell>
            <TableCell>
              {type === "event" ? payment.eventName : payment.therapistName}
            </TableCell>
            <TableCell>{getTimeForamte(payment.paymentTime)}</TableCell>
            <TableCell>${payment.amount}</TableCell>
            <TableCell>{payment.status}</TableCell>

            <TableCell className="mx-auto">
              {payment.status == "SUCCESS" && (
                <Button
                  variant="outline"
                  className="flex py-2 font-normal bg-[#17784b] text-white hover:text-[#17784b] "
                  size="sm"
                  onClick={() => {
                    handleDownloadPDF({
                      name:
                        type === "event"
                          ? payment.eventName
                          : payment.therapistName,
                      userName: userName,
                      amount: payment.amount,
                      date: payment.paymentTime,
                      transactionId: payment.transactionId.slice(0, 15),
                    });
                  }}
                >
                  <Download className="mr-2 h-4 w-4 "  />
                  Download
                </Button>
              )}
            </TableCell>

            {(type != "event"  && payment.status == "SUCCESS") && (
              <TableCell className="">
                {payment.reviewDone ? <p className="text-teal-700 font-semibold ">Review Done</p> : <Button className="bg-[#17784b]" onClick={()=>handleAddReview(payment.id)}>Add Review</Button>}
              </TableCell>
            )}
            {
              open && <ReviewModal open={open}  setOpen={setOpen} id={paymentId}></ReviewModal>
            }
          </TableRow>
        ))}
      </TableBody>

    </Table>
  );
};

export default TableInfo;
