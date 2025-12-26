import ConfirmModal from "@/components/common/ConfirmModal";
import { ConfirmContextType, ConfirmOptions } from "@/types/common/confirm";
import React, { createContext, useContext, useRef, useState } from "react";

const ConfirmContext = createContext<ConfirmContextType | null>(null);

export const useConfirm = () => {
  const ctx = useContext(ConfirmContext);

  if (!ctx) throw new Error("useConfirm must be used within ConfirmProvider");
  return ctx;
};

export const ConfirmProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [open, setOpen] = useState(false);
  const [opts, setOpts] = useState<ConfirmOptions>({ message: "" });

  const resolverRef = useRef<((value: boolean) => void) | null>(null);

  const confirm: ConfirmContextType["confirm"] = (messageOrOptions) => {
    const nextOpts: ConfirmOptions =
      typeof messageOrOptions === "string"
        ? { message: messageOrOptions }
        : messageOrOptions;

    setOpts(nextOpts);
    setOpen(true);

    return new Promise<boolean>((resolve) => {
      resolverRef.current = resolve;
    });
  };

  const handleOk = () => {
    setOpen(false);
    resolverRef.current?.(true);
    resolverRef.current = null;
  };
  const handleCancel = () => {
    setOpen(false);
    resolverRef.current?.(false);
    resolverRef.current = null;
  };

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}
      <ConfirmModal
        open={open}
        title={opts.title}
        message={opts.message}
        okText={opts.okText}
        cancelText={opts.cancelText}
        onOk={handleOk}
        onCancel={handleCancel}
      ></ConfirmModal>
    </ConfirmContext.Provider>
  );
};
