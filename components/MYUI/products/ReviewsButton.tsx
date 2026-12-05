import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Pencil, Trash } from "lucide-react";
import Modal, { ModalOpen, ModalWindow } from "../Modal";
import EditComment from "./EditComment";
import DeleteComment from "./DeleteComment";

function ReviewsButton({
  productName,
  productId,
  commentId,
  coment,
  rate,
}: {
  productName?: string;
  productId?: string;
  commentId?: string;
  coment: string;
  rate: number;
}) {
  return (
    <Modal>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              className="flex hover:border-primary/40 hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-primary/30 md:w-auto"
            />
          }
        >
          <MoreVertical />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          dir="rtl"
          sideOffset={10}
          className="z-100! w-40 rounded-xl border-primary/15 bg-white p-2 shadow-xl shadow-primary/10 flex flex-col gap-y-1"
        >
          <ModalOpen opens="deleteComment">
            <Button
              type="button"
              className="flex items-center justify-start py-5.5 hover:bg-red-200! hover:text-red-700!"
              variant="destructive"
            >
              <Trash className="size-4" />
              حذف
            </Button>
          </ModalOpen>

          <ModalOpen opens="editComment">
            <Button
              className="flex items-center justify-start py-5.5"
              variant="ghost"
            >
              <Pencil className="size-4 text-primary" />
              ویرایش
            </Button>
          </ModalOpen>
        </DropdownMenuContent>
      </DropdownMenu>

      <ModalWindow
        width="w-[92%] max-w-sm md:w-[30%]"
        name="deleteComment"
      >
        <DeleteComment productId={productId} commentId={commentId} />
      </ModalWindow>

      <ModalWindow
        width="w-[92%] max-w-md md:w-[35%]"
        name="editComment"
      >
        <EditComment
          productId={productId}
          commentId={commentId}
          comment={coment}
          defultRating={rate}
          productName={productName}
        />
      </ModalWindow>
    </Modal>
  );
}

export default ReviewsButton;
