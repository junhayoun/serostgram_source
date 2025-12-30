import { useAlert } from "@/context/AlertContext";
import { useConfirm } from "@/context/ConfirmContext";
import React from "react";
import { Link, useLocation } from "react-router-dom";

const NavBottom: React.FC = () => {
  const { pathname } = useLocation();
  const active = (p: string) => (pathname === p ? "active" : "");
  const isActive = (path: string) =>
    location.pathname === path ||
    (path === "/home" && location.pathname === "/");
  const { showAlert } = useAlert();
  const { confirm } = useConfirm();

  const onConfirm = async () => {
    const ok = await confirm({
      title: "서비스 알림",
      message:
        "해당 서비스는 결제시 이용 가능합니다. \n '윤준하'님의 신한계좌로 입금하시겠습니까?",
      okText: "입금",
      cancelText: "취소",
    });
    if (!ok) return;

    // 삭제 로직...
    showAlert("입금이 완료되었습니다.", "success");
  };
  return (
    <div className="nav_bottom">
      <Link className={active("/home")} to="/home">
        <img
          src={
            isActive("/home")
              ? "/images/accueil_black.png"
              : "/images/accueil2.png"
          }
          alt="home"
        />
      </Link>

      <Link
        className={active("/explore")}
        to="/explore"
        onClick={(e) => {
          onConfirm();
          e.preventDefault();
        }}
      >
        <img src="/images/compass.png" alt="explore" />
      </Link>

      <Link
        className={active("/reels")}
        to="/reels"
        onClick={(e) => {
          onConfirm();
          e.preventDefault();
        }}
      >
        <img src="/images/video.png" alt="reels" />
      </Link>

      <Link
        className={active("/messages")}
        to="/messages"
        onClick={(e) => {
          onConfirm();
          e.preventDefault();
        }}
      >
        <img src="/images/send.png" alt="messages" />
      </Link>

      <Link className={active("/profile")} to="/profile">
        <img className="circle" src="/images/profile_img.png" alt="profile" />
      </Link>
    </div>
  );
};

export default NavBottom;
