import { Button } from "@/components/ui/button";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { getProductReviews } from "@/lib/data";
import { formatPersianDate } from "@/lib/utils";
import { MessageCircleHeart, Star, User } from "lucide-react";
import ReviewsButton from "./ReviewsButton";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import { ReviewReply } from "@/lib/difintions";
import Modal, { ModalOpen, ModalWindow } from "../Modal";
import CommentForm from "./CommentForm";
import NoData from "../NoData";
import ReplyModal from "./ReplyModal";
import Pagination from "./Pagination";

async function ProductReviews({
  productId,
  productName,
  page,
}: {
  productId: string;
  productName: string;
  page: number;
}) {
  await connection();

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { reviews, totalPages, totalReviews, averageRating } =
    await getProductReviews(productId, page);

  return (
    <section
      id="product-reviews"
      className="mt-16 w-[93%] space-y-8 border-t border-border pt-10"
    >
      <div className="relative flex items-center">
        <Star className="absolute mt-5 size-11 rotate-15 rounded-lg bg-sidebar-accent p-2 text-primary shadow-sm shadow-primary" />

        <div className="mr-9">
          <TextGenerateEffect
            classNameWord="text-xl md:text-3xl!"
            words="امتیاز و دیدگاه کاربران"
          />
        </div>
      </div>

      <div className="relative mt-5 flex w-full flex-col gap-5 md:flex-row">
        <div className="md:sticky top-24 h-fit w-full self-start rounded-xl border border-muted p-3 md:w-[40%]">
          <div className="flex flex-col gap-4">
            <div className="border-b border-border py-3">
              <span className="text-3xl font-bold">
                {averageRating.toFixed(1)} <span className="text-lg">از 5</span>
              </span>

              <ShownRating rating={averageRating} className="size-7" />

              <span className="text-xs text-muted-foreground">
                میانگین امتیاز از {totalReviews} دیدگاه
              </span>
            </div>

            <span className="text-xs text-muted-foreground">
              شما هم درباره این کالا دیدگاه ثبت کنید.
            </span>

            <Modal>
              <ModalOpen opens="commentModal">
                <Button variant="outline" className="w-full py-5">
                  ثبت دیدگاه
                </Button>
              </ModalOpen>

              <ModalWindow width="w-[90%] md:w-[35%]" name="commentModal">
                <CommentForm
                  productId={productId}
                  productName={productName}
                  userId={user?.id}
                />
              </ModalWindow>
            </Modal>
          </div>
        </div>

        {reviews.length > 0 ? (
          <div className="w-full md:w-[60%]">
            <ul className="h-fit w-full gap-y-3 rounded-xl border border-muted p-3">
              {reviews.map((review) => (
                <li
                  key={review.id}
                  className="w-full border-b-2 border-muted px-3 py-5 last:border-b-0!"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <User className="size-8 shrink-0 rounded-xl bg-muted p-1.5 text-primary" />

                        <span className="text-sm font-semibold text-foreground">
                          {`${review.profile.first_name} ${review.profile.last_name}`}
                        </span>
                      </div>

                      <ShownRating rating={review.rating ?? 0} />

                      <h4 className="mt-2 mr-10 text-sm font-semibold leading-8 text-accent-foreground wrap-break-word md:text-base">
                        {review.comment}
                      </h4>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <span className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatPersianDate(review.created_at)}
                      </span>

                      {review.user_id === user?.id && (
                        <ReviewsButton
                          productId={review.product_id}
                          commentId={review.id}
                          coment={review.comment}
                          rate={review.rating}
                          productName={productName}
                        />
                      )}
                    </div>
                  </div>

                  {user && (
                    <div className="mr-10 mt-2">
                      <ReplyModal
                        productId={productId}
                        parentReviewId={review.id}
                        replyToUserId={review.user_id}
                        replyToName={`${review.profile.first_name} ${review.profile.last_name}`}
                      />
                    </div>
                  )}

                  <div className="mr-3 mb-2 mt-5 space-y-5 border-r-3 border-primary pr-3 sm:mr-5 sm:pr-4">
                    {review.replies?.map((reply: ReviewReply) => (
                      <div key={reply.id}>
                        <div className="flex items-center gap-2">
                          <User className="size-7 shrink-0 rounded-xl bg-muted p-1.5 text-primary" />

                          <h6 className="text-sm font-semibold text-foreground">
                            {`${reply.profile.first_name} ${reply.profile.last_name}`}
                          </h6>
                        </div>

                        <div className="mr-9">
                          <span className="text-xs text-muted-foreground">
                            در پاسخ به{" "}
                            {`${reply.reply_to_profile.first_name} ${reply.reply_to_profile.last_name}`}
                          </span>

                          <p className="mt-3 text-sm leading-7 text-foreground wrap-break-word">
                            {reply.comment}
                          </p>

                          {user && (
                            <div className="mt-2">
                              <ReplyModal
                                productId={productId}
                                parentReviewId={review.id}
                                replyToUserId={reply.user_id}
                                replyToName={`${reply.profile.first_name} ${reply.profile.last_name}`}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ul>

            <Pagination
              totalPage={totalPages}
              scroll={false}
              scrollTarget="product-reviews"
            />
          </div>
        ) : (
          <Modal>
            <NoData
              Icon={MessageCircleHeart}
              title="هنوز دیدگاهی ثبت نشده!"
              message="اولین نفری باشید که تجربه‌اش رو درباره این محصول با بقیه به اشتراک می‌ذاره."
              className="w-full"
            >
              <ModalOpen opens="commentModal">
                <Button className="mt-3 px-10 py-5">ثبت دیدگاه</Button>
              </ModalOpen>

              <ModalWindow width="w-[90%] md:w-[35%]" name="commentModal">
                <CommentForm
                  productId={productId}
                  productName={productName}
                  userId={user?.id}
                />
              </ModalWindow>
            </NoData>
          </Modal>
        )}
      </div>
    </section>
  );
}

function ShownRating({
  rating,
  className,
}: {
  rating: number;
  className?: string;
}) {
  const safeRating = Math.max(0, Math.min(5, rating));

  return (
    <div className="mt-1 mr-8 flex items-center gap-x-0.5">
      {Array.from({ length: 5 }, (_, i) => {
        const fillPercentage = Math.max(
          0,
          Math.min(100, (safeRating - i) * 100),
        );

        return (
          <span key={i} className="relative inline-flex">
            <Star
              className={`size-5 fill-gray-300 text-gray-300 ${className ?? ""}`}
            />

            {fillPercentage > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercentage}%` }}
              >
                <Star
                  className={`size-5 fill-yellow-600 text-yellow-600 ${className ?? ""}`}
                />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export default ProductReviews;
