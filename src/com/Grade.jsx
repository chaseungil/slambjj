function Grade() {
  return (
    <>
      <section className="con04">
        <div className="wrap">
          <div className="title">
            <h2>
              EARN YOUR<span> STRIPES.</span>
            </h2>
          </div>
          <div className="con04_after">
            <h4>
              <span>블루 벨트</span> <span>3</span>그랄까지
            </h4>
            <h5>
              <span>4</span> SESSIONS LEFT
            </h5>
            <h6>남은 필수 수련 횟수</h6>
            <ul>
              {Array.from({ length: 10 }).map((_, index) => (
                <li key={index}></li>
              ))}
            </ul>
            <div>
              <p>현재 등급 출석</p>
              <p>
                <span>26회 완료</span> / 기준30회
              </p>
            </div>
          </div>
          <div className="con04_now">
            <div className="con04_now01">
              <h4>
                <span>블루 벨트</span> <span>2</span>그랄
              </h4>
              <h4>
                <span>146</span> MATS
              </h4>
            </div>
            <div className="belt">
              <p>SLAM.</p>
              <div>
                <ul>
                  {Array.from({ length: 4 }).map((_, index) => (
                    <li key={index}></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="con04_history">
            <ul>
              <li>
                <h5>
                  <span>■</span> 블루 벨트 2그랄 승급
                  <span>
                    <br />
                    SLAM HEAD COACH
                  </span>
                </h5>
                <p>2026.09.15.</p>
              </li>
              <li>
                <h5>
                  <span>■</span> 블루 벨트 1그랄 승급
                  <span>
                    <br />
                    SLAM HEAD COACH
                  </span>
                </h5>
                <p>2026.05.20.</p>
              </li>
              <li>
                <h5>
                  <span>■</span> 블루 벨트 승급
                  <span>
                    <br />
                    SLAM HEAD COACH
                  </span>
                </h5>
                <p>2026.01.10.</p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
export default Grade;
