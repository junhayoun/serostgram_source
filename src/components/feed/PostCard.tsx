import React from "react";
import { useAlert } from "@/context/AlertContext";
import { useConfirm } from "@/context/ConfirmContext";
import dayjs from "dayjs";
export interface PostCardProps {
  avatar: string;
  username: string;
  timeMinutes: number;
  image: string;
  likes: number;
  description: string;
  commentsCount: number;
}

const PostCard: React.FC<PostCardProps> = ({
  avatar,
  username,
  timeMinutes,
  image,
  likes,
  description,
  commentsCount,
}) => {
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

  const getFeedDate = (path: string) => {
    const fileName = path.split("/").pop() ?? "";
    return fileName.split("_")[0]; // 확장자 있어도 상관없음
  };

  const getInstagramTime = (path: string) => {
    const yyyymmdd = getFeedDate(path);
    if (!yyyymmdd) return "";

    const postDate = dayjs(yyyymmdd, "YYYYMMDD");
    const now = dayjs();

    const hours = now.diff(postDate, "hour");
    const days = now.diff(postDate, "day");
    const weeks = now.diff(postDate, "week");

    if (hours < 1) return "방금";
    if (hours < 24) return `${hours}시간`;
    if (days < 7) return `${days}일`;
    return `${weeks}주`;
  };

  return (
    <div className="post post_modal">
      <div className="image">
        <img src={image} alt="post" />
      </div>

      <div className="desc">
        <div className="info">
          <div className="person">
            <img src={avatar} alt={username} />
            <a href="#">{username}</a>
            <span className="circle">.</span>
            <span>{getInstagramTime(image)}</span>
          </div>
          <div className="more">
            <img
              src="/images/show_more.png"
              alt="show more"
              onClick={onConfirm}
            />
          </div>
        </div>

        <div className="icons">
          <div className="icon_left d-flex">
            <div className="like">
              <img
                className="not_loved"
                src="/images/heart.png"
                onClick={onConfirm}
              />
              <img className="loved" src="/images/heart.png" />
            </div>
            <div className="chat">
              <button
                type="button"
                className="btn p-0"
                data-bs-toggle="modal"
                data-bs-target="#message_modal"
                onClick={onConfirm}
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
                onClick={onConfirm}
              >
                <img src="/images/send.png" onClick={onConfirm} />
              </button>
            </div>
          </div>
          <div className="save not_saved">
            <img className="hide saved" src="/images/save_black.png" />
            <img
              className="not_saved"
              src="/images/save-instagram.png"
              onClick={onConfirm}
            />
          </div>
        </div>

        <div className="liked">
          <a className="bold" href="#">
            {likes} likes
          </a>
        </div>

        <div className="post_desc">
          <p>
            <a className="bold" href="#" onClick={onConfirm}>
              {username}
            </a>{" "}
            {description}
          </p>
          <p>
            <a className="gray" href="#" onClick={onConfirm}>
              View all {commentsCount} comments
            </a>
          </p>
          <input type="text" placeholder="Add a comments..." />
        </div>
      </div>
    </div>
  );
};

export default PostCard;
