export type AlertType = "success"|"error"|"info";

export type AlertState = {
  message: string;
  type: AlertType;
};

export type  AlertContextType = {
  showAlert: (message: string, type?: AlertType) => void;
};

export type AlertProps = {
 message: string;
 type: AlertType;
}