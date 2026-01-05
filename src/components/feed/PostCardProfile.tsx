import React, { useMemo, useState } from "react";
import { useSwipeable } from "react-swipeable";
import { useAlert } from "@/context/AlertContext";
import { useConfirm } from "@/context/ConfirmContext";
import dayjs from "dayjs";

export interface PostCardProfileProps {
  id: number;
  avatar: string;
  username: string;
  timeMinutes: number;
  image: string;
  likes: number;
  description: string;
  commentsCount: number;
  swiper: string[];
}

const PostCardProfile: React.FC<PostCardProfileProps> = ({
  id,
  avatar,
  username,
  timeMinutes,
  image,
  likes,
  description,
  commentsCount,
  swiper,
}) => {
  const images = useMemo(
    () => (swiper?.length ? swiper : [image]),
    [swiper, image]
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  const goPrev = () => setCurrentIndex((i) => Math.max(i - 1, 0));
  const goNext = () =>
    setCurrentIndex((i) => Math.min(i + 1, images.length - 1));
  const handlers = useSwipeable({
    onSwipedLeft: goNext,
    onSwipedRight: goPrev,
    trackMouse: true,
    preventScrollOnSwipe: true,
  });
  const canPrev = currentIndex > 0;
  const canNext = currentIndex < images.length - 1;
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
      <div className="image" {...handlers}>
        <div
          className="swipe-wrapper"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((src, idx) => (
            <img key={`${src}-${idx}`} src={src} alt={`post-${idx}`} />
          ))}
        </div>

        {/* 좌/우 버튼 */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              className={`nav-btn left ${canPrev ? "" : "disabled"}`}
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              disabled={!canPrev}
              aria-label="Previous image"
            >
              <span>{"<"}</span>
            </button>

            <button
              type="button"
              className={`nav-btn right ${canNext ? "" : "disabled"}`}
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              disabled={!canNext}
              aria-label="Next image"
            >
              <span>{">"}</span>
            </button>
          </>
        )}

        {/* dot 클릭 이동 */}
        {images.length > 1 && (
          <div className="pagination" onClick={(e) => e.stopPropagation()}>
            {images.map((_, idx) => (
              <span
                key={idx}
                className={idx === currentIndex ? "dot active" : "dot"}
                onClick={() => setCurrentIndex(idx)}
              />
            ))}
          </div>
        )}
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
              >
                <img src="/images/bubble-chat.png" onClick={onConfirm} />
              </button>
            </div>
            <div className="send">
              <button
                type="button"
                className="btn p-0"
                data-bs-toggle="modal"
                data-bs-target="#send_message_modal"
              >
                <img src="/images/send.png" onClick={onConfirm} />
              </button>
            </div>
          </div>
          <div className="save not_saved">
            <img
              className="hide saved"
              src="/images/save_black.png"
              onClick={onConfirm}
            />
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
            <a className="bold" href="#">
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

export default PostCardProfile;
