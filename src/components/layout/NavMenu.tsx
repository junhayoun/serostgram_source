import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAlert } from "@/context/AlertContext";
import { useConfirm } from "@/context/ConfirmContext";
const NavMenu: React.FC = () => {
  const location = useLocation();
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
    <div className="nav_menu">
      <div className="fix_top">
        <div className="nav">
          <div className="logo">
            <Link to="/home">
              <img
                className="d-block d-lg-none small-logo"
                src="/images/instagram.png"
                alt="logo"
              />
              <img
                className="d-none d-lg-block"
                src="/images/logo_menu2.png"
                alt="logo"
              />
            </Link>
          </div>
          <div className="menu">
            <ul>
              <li>
                <Link className={isActive("/home") ? "active" : ""} to="/home">
                  <img
                    src={
                      isActive("/home")
                        ? "/images/accueil_black.png"
                        : "/images/accueil2.png"
                    }
                    alt="home"
                  />
                  <span className="d-none d-lg-block">홈</span>
                </Link>
              </li>
              <li id="search_icon">
                <a
                  href="#"
                  onClick={(e) => {
                    onConfirm();
                    e.preventDefault();
                  }}
                >
                  <img src="/images/search.png" alt="search" />
                  <span className="d-none d-lg-block search">검색</span>
                </a>
              </li>
              <li>
                <Link
                  className={isActive("/explore") ? "active" : ""}
                  to="/explore"
                  onClick={(e) => {
                    onConfirm();
                    e.preventDefault();
                  }}
                >
                  <img src="/images/compass.png" alt="explore" />
                  <span className="d-none d-lg-block">탐색 탭</span>
                </Link>
              </li>
              <li>
                <Link
                  className={isActive("/reels") ? "active" : ""}
                  to="/reels"
                  onClick={(e) => {
                    onConfirm();
                    e.preventDefault();
                  }}
                >
                  <img src="/images/video.png" alt="reels" />
                  <span className="d-none d-lg-block">릴스</span>
                </Link>
              </li>
              <li>
                <Link
                  className={isActive("/messages") ? "active" : ""}
                  to="/messages"
                  onClick={(e) => {
                    onConfirm();
                    e.preventDefault();
                  }}
                >
                  <img src="/images/send.png" alt="messages" />
                  <span className="d-none d-lg-block">메시지</span>
                </Link>
              </li>
              <li>
                <Link
                  className={isActive("/profile") ? "active" : ""}
                  to="/profile"
                >
                  <img
                    className="circle"
                    src="/images/profile_img.png"
                    alt="profile"
                  />
                  <span className="d-none d-lg-block">프로필</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavMenu;
