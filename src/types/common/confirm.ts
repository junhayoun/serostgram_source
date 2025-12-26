export type ConfirmOptions={
    title?: string;
    message: string;
    okText?: string;
    cancelText?: string;
}

export type ConfirmContextType ={
    confirm: (messageOptions: string|ConfirmOptions)=>Promise<boolean>;
}

export type ConfirmProps = {
  open: boolean;
  title?: string;
  message: string;
  okText?: string;
  cancelText?: string;
  onOk: () => void;
  onCancel: () => void;
};