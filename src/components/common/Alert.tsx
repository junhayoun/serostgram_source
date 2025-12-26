import { AlertProps } from "@/types/common/alert";

const Alert = ({ message, type }: AlertProps) => {
  return <div className={`global-alert ${type}`}>{message}</div>;
};

export default Alert;
