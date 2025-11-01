import Spinner from "@/component/Spinner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";

const ReviewModal = ({ open, setOpen, id }) => {
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);
  const [laoding, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log("Submitted review:", review, "with rating:", rating);
    const body = {
      rating: rating,
      comment: review,
      paymentTransactionId: id,
    };
    try {
      const res = await fetch(`${import.meta.env.VITE_Backend}/auth/addReview`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.statusCodeValue == 200) {
        toast.success("Review Added Successfully");
      }else toast.error("Something went wrong. Try Again");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong. Try Again");
    }
    setLoading(false);
    setOpen(false);
    setReview("");
    setRating(0);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Write a Review</DialogTitle>
          <DialogDescription>
            Share your thoughts and rate your experience.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="review" className="text-right">
                Review
              </Label>
              <Textarea
                id="review"
                value={review}
                onChange={(e) => setReview(e.target.value)}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="rating" className="text-right">
                Rating
              </Label>
              <div className="col-span-3 flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-6 w-6 cursor-pointer ${
                      star <= rating
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                    }`}
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={!review || rating === 0}>
              {laoding ? <Spinner></Spinner> : "Post Review"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
export default ReviewModal;
