import React, { useState } from "react";
import FeedPop from "@/components/pop/FeedPop";
import Modal from "@/components/layout/Modal";
import { postsData } from "@/data/postData";
import { Post } from "@/types/post";
import { useSwipeable } from "react-swipeable";
import { useAlert } from "@/context/AlertContext";
import { useConfirm } from "@/context/ConfirmContext";
import dayjs from "dayjs";
const Profile: React.FC = () => {
  const [openFeedPop, setOpenFeedPop] = useState(false);
  const [activeTab, setActiveTab] = useState<"home" | "saved" | "tagged">(
    "home"
  );
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const openPostModal = (post: Post) => {
    setSelectedPost(post);
    setOpenFeedPop(true);
  };

  const closePostModal = () => {
    setOpenFeedPop(false);
    setSelectedPost(null); // 닫을 때 선택값도 초기화(추천)
  };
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

  const strDt = dayjs("2025-05-20");
  const fmStrDt = strDt.format("YYYY.MM.DD");
  const tdyDt = dayjs();
  const fmTdyDt = tdyDt.format("YYYY.MM.DD");

  const dayDiff = tdyDt.diff(strDt, "day") + 1;

  return (
    <>
      <div className="post_page">
        <div className="profile_container">
          <div className="profile_info">
            <div className="cart">
              <div className="img">
                <img src="/images/profile_img.png" alt="" />
              </div>
              <div className="info">
                <p className="name">SE:RO</p>
                <div className="general_info">
                  <p>
                    게시물 <span>{postsData.home.length}</span>
                  </p>
                  <p>
                    팔로워 <span>19</span>
                  </p>
                  <p>
                    팔로잉 <span>19</span>
                  </p>
                </div>
                <p className="nick_name">새 로</p>
                <p className="desc">
                  moments & memories 📸 <br />
                  {fmStrDt} ~ {fmTdyDt}
                  <br />
                  {dayDiff}일의 순간들
                </p>
              </div>
            </div>
          </div>
          <div className="highlights">
            <div className="highlight highlight_add">
              <div className="img">
                <img src="/images/plus.png" alt="" onClick={onConfirm} />
              </div>
              <p>New</p>
            </div>
          </div>
          <hr />
          <div className="posts_profile">
            <ul
              className="nav-pills w-100 d-flex justify-content-center"
              id="pills-tab"
              role="tablist"
            >
              <li className="nav-item mx-2" role="presentation">
                <button
                  className={`nav-link ${activeTab === "home" ? "active" : ""}`}
                  onClick={() => setActiveTab("home")}
                >
                  <img src="/images/feed.png" alt="posts" />
                  POSTS
                </button>
              </li>
              <li className="nav-item mx-2" role="presentation">
                <button
                  className={`nav-link ${
                    activeTab === "saved" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("saved")}
                >
                  <img src="/images/save-instagram.png" alt="saved posts" />
                  SAVED
                </button>
              </li>
              <li className="nav-item mx-2" role="presentation">
                <button
                  className={`nav-link ${
                    activeTab === "tagged" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("tagged")}
                >
                  <img src="/images/tagged.png" alt="tagged posts" />
                  TAGGED
                </button>
              </li>
            </ul>
            <div className="tab-content" id="pills-tabContent">
              <div
                className={`tab-pane fade ${
                  activeTab === "home" ? "show active" : ""
                }`}
              >
                <div className="post">
                  {[...postsData.home]
                    .sort((a, b) => b.id - a.id)
                    .map((item) => (
                      <div className="item" key={item.id}>
                        <img
                          className="img-fluid item_img"
                          src={item.image}
                          alt=""
                          onClick={() => openPostModal(item)}
                        />
                      </div>
                    ))}
                </div>
              </div>
              {/* SAVED */}
              <div
                className={`tab-pane fade ${
                  activeTab === "saved" ? "show active" : ""
                }`}
              >
                <div className="post">
                  {postsData.saved
                    .sort((a, b) => b.id - a.id)
                    .map((item) => (
                      <div className="item" key={item.id}>
                        <img
                          className="img-fluid item_img"
                          src={item.image}
                          alt=""
                          onClick={() => openPostModal(item)}
                        />
                      </div>
                    ))}
                </div>
              </div>
              {/* TAGGED */}
              <div
                className={`tab-pane fade ${
                  activeTab === "tagged" ? "show active" : ""
                }`}
              >
                <div className="post">
                  {postsData.tagged
                    .sort((a, b) => b.id - a.id)
                    .map((item) => (
                      <div className="item" key={item.id}>
                        <img
                          className="img-fluid item_img"
                          src={item.image}
                          alt=""
                          onClick={() => openPostModal(item)}
                        />
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="modal fade"
          id="create_modal"
          tabIndex={-1}
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h1
                  className="modal-title w-100 fs-5 d-flex align-items-end justify-content-between"
                  id="exampleModalLabel"
                >
                  <span className="title_create">Create new post</span>
                  <button className="next_btn_post btn_link"></button>
                </h1>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <img
                  className="up_load"
                  src="/images/upload.png"
                  alt="upload"
                />
                <p>Drag photos and videos here</p>
                <button className="btn btn-primary btn_upload">
                  select from your computer
                  <form id="upload-form">
                    <input
                      className="input_select"
                      type="file"
                      id="image-upload"
                      name="image-upload"
                    />
                  </form>
                </button>
                <div id="image-container" className="hide_img"></div>
                <div id="image_description" className="hide_img">
                  <div className="img_p"></div>
                  <div className="description">
                    <div className="cart">
                      <div>
                        <div className="img">
                          <img src="/images/profile_img.jpg" />
                        </div>
                        <div className="info">
                          <p className="name">Zineb_essoussi</p>
                        </div>
                      </div>
                    </div>
                    <form>
                      <textarea
                        id="emoji_create"
                        placeholder="write your email"
                      ></textarea>
                    </form>
                  </div>
                </div>
                <div className="post_published hide_img">
                  <img src="/images/uploaded_post.gif" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal open={openFeedPop} onClose={closePostModal}>
        {selectedPost && <FeedPop post={selectedPost} />}
      </Modal>
    </>
  );
};

export default Profile;
