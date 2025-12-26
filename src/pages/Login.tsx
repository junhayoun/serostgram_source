import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { userData } from "@/data/userData";
import { setToken } from "@/utils/auth";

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
  const from = (location.state as any)?.from ?? "/home";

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
                <a href="#">
                  <img src="/images/facebook.png" alt="facebook icon" />
                  Log in with Facebook
                </a>
              </div>

              <div className="forget-password">
                <a href="#">Forgot password?</a>
              </div>
            </div>
          </div>

          <div className="sing-up border_insc">
            <p>
              Don&apos;t have an account? <a href="/signup">Sign up</a>
            </p>
          </div>

          <div className="download">
            <p>Get the app.</p>
            <div>
              <img src="/images/google_play_icon.png" alt="google play" />
              <img src="/images/microsoft-icon.png" alt="microsoft" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
