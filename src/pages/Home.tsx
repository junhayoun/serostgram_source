import React from "react";
import StoryList from "@/components/feed/StoryList";
import Feed from "@/components/feed/Feed";
import { useAlert } from "@/context/AlertContext";
import { useConfirm } from "@/context/ConfirmContext";

const Home: React.FC = () => {
  const { showAlert } = useAlert();
  const { confirm } = useConfirm();

  const onDelete = async () => {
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
    <div className="post_page">
      <div className="second_container">
        <div className="main_section">
          <div className="posts_container">
            <StoryList />
            <div className="posts">
              <Feed />
            </div>
          </div>
        </div>

        <div className="followers_container">
          <div>
            {/* 내 프로필 카드 */}
            <div className="cart">
              <div>
                <div className="img">
                  <img src="/images/profile_img.png" alt="" />
                </div>
                <div className="info">
                  <p className="name">SE:RO</p>
                  <p className="second_name">새로</p>
                </div>
              </div>
              <div className="switch">
                <a href="#" onClick={onDelete}>
                  Switch
                </a>
              </div>
            </div>

            {/* 추천 리스트 */}
            <div className="suggestions">
              <div className="title">
                <h4>Suggestions for you</h4>
                <a className="dark" href="#" onClick={onDelete}>
                  See All
                </a>
              </div>

              <div className="cart">
                <div>
                  <div className="img">
                    <img
                      src="/images/profile_img.png"
                      alt=""
                      onClick={onDelete}
                    />
                  </div>
                  <div className="info">
                    <p className="name">SE:RO</p>
                    <p className="second_name">새로</p>
                  </div>
                </div>
                <div className="switch">
                  <button className="follow_text" onClick={onDelete}>
                    follow
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* followers_container 끝 */}
      </div>
    </div>
  );
};

export default Home;
