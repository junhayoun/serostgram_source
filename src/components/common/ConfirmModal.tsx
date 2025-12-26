import { ConfirmProps } from "@/types/common/confirm";

const ConfirmModal = ({
  open,
  title = "확인",
  message,
  okText = "확인",
  cancelText = "취소",
  onOk,
  onCancel,
}: ConfirmProps) => {
  if (!open) return null;
  return (
    <div className="confirm-backdrop" onClick={onCancel}>
      <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-header">{title}</div>
        <div className="confirm-body">{message}</div>
        <div className="confirm-actions">
          <button className="btn-cancel" onClick={onCancel}>
            {cancelText}
          </button>
          <button className="btn-ok" onClick={onOk}>
            {okText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
