import useFetch from "@/API Handle/useFetch";
import Loading from "@/component/Loading";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function ReviewDisplay({ therapistId }) {
  const { data: review, loading } = useFetch(
    `/auth/getReviewOfTherapist/${therapistId}`
  );
  
  if(loading)
    return <Loading></Loading>

  return (
    <div className="space-y-4 max-w-md">
      <p className="font-bold text-2xl">User Review</p>
      {review?.map((review, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center gap-4 ">
            <Avatar>
              {review.reviewerPic ? (
                <AvatarImage
                  src={review.reviewerPic}
                  alt={review.reviewerName}
                  className="w-32"
                />
              ) : (
                <AvatarFallback className="w-32">
                  {review.reviewerName.charAt(0)}
                </AvatarFallback>
              )}
            </Avatar>
            <div>
              <CardTitle>{review.reviewerName}</CardTitle>
              <span className="my-1 text-sm text-gray-600">
                {new Date(review.created_at).toLocaleDateString()}
              </span>
              <div className="flex items-center mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? "text-yellow-400 fill-current"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p>{review.comment}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
