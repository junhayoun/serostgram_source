import { useAlert } from "@/context/AlertContext";
import { useConfirm } from "@/context/ConfirmContext";
import React from "react";

export interface FeedPopProps {}

const FeedPop: React.FC<FeedPopProps> = ({}) => {
  const { showAlert } = useAlert();
  const { confirm } = useConfirm();
  //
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
    <div className="post">
      <div className="info">
        <div className="person">
          <img src="post" alt="post" />
          <a href="#">{2323}</a>
          <span className="circle">.</span>
          <span>m</span>
        </div>
        <div className="more">
          <img
            src="/images/show_more.png"
            alt="show more"
            onClick={onConfirm}
          />
        </div>
      </div>

      <div className="image">
        <img src="post" alt="post" />
      </div>

      <div className="desc">
        <div className="icons">
          <div className="icon_left d-flex">
            <div className="like">
              <img className="not_loved" src="/images/love.png" />
              <img className="loved" src="/images/heart.png" />
            </div>
            <div className="chat">
              <button
                type="button"
                className="btn p-0"
                data-bs-toggle="modal"
                data-bs-target="#message_modal"
              >
                <img src="/images/bubble-chat.png" />
              </button>
            </div>
            <div className="send">
              <button
                type="button"
                className="btn p-0"
                data-bs-toggle="modal"
                data-bs-target="#send_message_modal"
              >
                <img src="/images/send.png" />
              </button>
            </div>
          </div>
          <div className="save not_saved">
            <img className="hide saved" src="/images/save_black.png" />
            <img className="not_saved" src="/images/save-instagram.png" />
          </div>
        </div>

        <div className="liked">
          <a className="bold" href="#">
            likes
          </a>
        </div>

        <div className="post_desc">
          <p>
            <a className="bold" href="#">
              dsas
            </a>{" "}
            sadasdd
          </p>
          <p>
            <a className="gray" href="#">
              View all sadadsad comments
            </a>
          </p>
          <input type="text" placeholder="Add a comments..." />
        </div>
      </div>
    </div>
  );
};

export default FeedPop;
