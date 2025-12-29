import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { userData } from "@/data/userData";
import { setToken } from "@/utils/auth";
import { useAlert } from "@/context/AlertContext";
import { useConfirm } from "@/context/ConfirmContext";

declare global {
  interface Window {
    bootstrap?: any;
  }
}

const Login: React.FC = () => {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  // PrivateRoute가 넘겨준 원래 목적지(없으면 /home)
  const from = (location.state as any)?.from ?? "/profile";
  const { showAlert } = useAlert();
  const { confirm } = useConfirm();

  const onConfirm = async () => {
    const ok = await confirm({
      title: "서비스 알림",
      message: "서비스 준비중입니다. 불만있나요?",
      okText: "네",
      cancelText: "아니요",
    });
    if (!ok) return;

    // 삭제 로직...
    showAlert(
      "이 편지는 영국에서 최초로 시작되어 일년에 한바퀴를 돌면서 받는 사람에게 행운을 주었고 지금은 당신에게로 옮겨진 이 편지는 4일 안에 당신 곁을 떠나야 합니다. 이 편지를 포함해서 7통을 행운이 필요한 사람에게 보내 주셔야 합니다. 복사를 해도 좋습니다. 혹 미신이라 하실지 모르지만 사실입니다. 영국에서 HGXWCH이라는 사람은 1930년에 이 편지를 받았습니다. 그는 비서에게 복사해서 보내라고 했습니다. 며칠 뒤에 복권이 당첨되어 20억을 받았습니다. 어떤 이는 이 편지를 받았으나 96시간 이내 자신의 손에서 떠나야 한다는 사실을 잊었습니다. 그는 곧 사직되었습니다. 나중에야 이 사실을 알고 7통의 편지를 보냈는데 다시 좋은 직장을 얻었습니다. 미국의 케네디 대통령은 이 편지를 받았지만 그냥 버렸습니다. 결국 9일 후 그는 암살당했습니다. 기억해 주세요. 이 편지를 보내면 7년의 행운이 있을 것이고 그렇지 않으면 3년의 불행이 있을 것입니다. 그리고 이 편지를 버리거나 낙서를 해서는 절대로 안됩니다. 7통입니다. 이 편지를 받은 사람은 행운이 깃들 것입니다. 힘들겠지만 좋은 게 좋다고 생각하세요. 7년의 행운을 빌면서...",
      "error"
    );
  };
  useEffect(() => {
    const el = document.getElementById("carouselExampleSlidesOnly");
    if (el && window.bootstrap?.Carousel) {
      new window.bootstrap.Carousel(el, { ride: "carousel" });
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // 하드코딩 계정 체크
    if (id === userData.id && pw === userData.pw) {
      // 토큰은 임의 문자열로 저장(데모)
      setToken(`demo-token-${Date.now()}`);
      navigate(from, { replace: true });
      return;
    }

    setError("아이디 또는 비밀번호가 올바르지 않습니다.");
  };

  return (
    <div className="container">
      <div className="login">
        <div className="images d-none d-lg-block">
          <div className="frame">
            <img src="/images/home-phones.png" alt="picutre frame" />
          </div>

          <div className="sliders">
            <div
              id="carouselExampleSlidesOnly"
              className="carousel slide carousel-fade"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src="/images/screenshot1.png"
                    className="d-block"
                    alt="s1"
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="/images/screenshot2.png"
                    className="d-block"
                    alt="s2"
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="/images/screenshot3.png"
                    className="d-block"
                    alt="s3"
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="/images/screenshot4.png"
                    className="d-block"
                    alt="s4"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="content">
          <div className="log-on border_insc">
            <div className="logo">
              <img src="/images/logo_menu2.png" alt="Instagram logo" />
            </div>

            <form onSubmit={handleLogin}>
              <div>
                <input
                  type="text"
                  name="id"
                  placeholder="id"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  autoComplete="username"
                />
              </div>
              <div>
                <input
                  type="password"
                  name="password"
                  placeholder="password"
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  autoComplete="current-password"
                />
              </div>

              {error && <p style={{ marginTop: 12, fontSize: 13 }}>{error}</p>}

              <button className="log_btn" type="submit">
                Log in
              </button>
            </form>

            <div className="other-ways">
              <div className="seperator">
                <span className="ligne"></span>
                <span className="ou">OR</span>
                <span className="ligne"></span>
              </div>

              <div className="facebook-connection">
                <a href="#" onClick={onConfirm}>
                  <img src="/images/facebook.png" alt="facebook icon" />
                  Log in with Facebook
                </a>
              </div>

              <div className="forget-password" onClick={onConfirm}>
                <a href="#">Forgot password?</a>
              </div>
            </div>
          </div>

          <div className="sing-up border_insc">
            <p>
              Don&apos;t have an account? <a onClick={onConfirm}>Sign up</a>
            </p>
          </div>

          <div className="download">
            <p>Get the app.</p>
            <div>
              <img
                src="/images/google_play_icon.png"
                alt="google play"
                onClick={onConfirm}
              />
              <img
                src="/images/microsoft-icon.png"
                alt="microsoft"
                onClick={onConfirm}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
