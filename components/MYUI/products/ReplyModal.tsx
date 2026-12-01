"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import Modal, { ModalOpen, ModalWindow } from "../Modal";
import ReplyForm from "./ReplyForm";

type Props = {
  productId: string;
  parentReviewId: string;
  replyToUserId: string;
  replyToName: string;
};

function ReplyModal({
  productId,
  parentReviewId,
  replyToUserId,
  replyToName,
}: Props) {
  return (
    <Modal>
      <ModalOpen opens="replyModal">
        <Button
          type="button"
          variant="ghost"
          className="h-8 gap-1.5 px-2 text-xs text-primary hover:bg-primary/10"
        >
          <MessageCircle className="size-4" />
          پاسخ دادن
        </Button>
      </ModalOpen>

      <ModalWindow width="w-[90%] md:w-[35%]" name="replyModal">
        <ReplyForm
          productId={productId}
          parentReviewId={parentReviewId}
          replyToUserId={replyToUserId}
          replyToName={replyToName}
        />
      </ModalWindow>
    </Modal>
  );
}

export default ReplyModal;
