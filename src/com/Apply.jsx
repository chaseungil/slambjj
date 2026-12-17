// 폰트어썸
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { faAlarmClock } from "@fortawesome/free-regular-svg-icons";

import { useState } from "react";

function Apply() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selected, setSelected] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  // 빈 칸 배열과 날짜 배열 만들기
  const emptyDays = Array.from({ length: firstDay });
  const days = Array.from({ length: lastDate }, (_, i) => i + 1);

  // 이전 달 / 다음 달 이동
  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };
  return (
    <>
      <section className="con03">
        <div className="calendar">
          <div className="up">
            <button type="button" className="prev" onClick={handlePrevMonth}>
              ❮
            </button>
            <h3 className="monthYear">
              {year}년 {month + 1}월
            </h3>
            <button type="button" className="next" onClick={handleNextMonth}>
              ❯
            </button>
          </div>
          <div className="days">
            <div>일</div>
            <div>월</div>
            <div>화</div>
            <div>수</div>
            <div>목</div>
            <div>금</div>
            <div>토</div>
          </div>
          <div className="dates" id="dates">
            {/* 1. 첫째 날 이전 빈 칸 생성 */}
            {emptyDays.map((_, idx) => (
              <div key={`empty-${idx}`} className="empty"></div>
            ))}

            {/* 2. 날짜 생성 */}
            {days.map((day) => {
              // 오늘 날짜 확인
              const isToday =
                year === today.getFullYear() &&
                month === today.getMonth() &&
                day === today.getDate();

              // 요일 계산 (0: 일요일, 6: 토요일)
              const week = (firstDay + day - 1) % 7;

              // 선택된 날짜 확인
              const isSelected =
                selected &&
                selected.year === year &&
                selected.month === month &&
                selected.day === day;

              // 기존 apply.js와 동일한 클래스명 조합
              const classNames = [
                isToday ? "today" : "",
                week === 0 ? "sunday" : "",
                week === 6 ? "saturday" : "",
                isSelected ? "selected" : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <div
                  key={day}
                  className={classNames}
                  onClick={() => {
                    const pick = { year, month, day };
                    setSelected(pick);
                    console.log(pick);
                  }}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>

        <ul className="clss">
          <li>
            <div className="clssL">
              <p>
                <span>
                  <FontAwesomeIcon className="ico" icon={faAlarmClock} />
                  11:00 ~ 11:50
                </span>
              </p>
              <p>11:00</p>
              <p>
                <FontAwesomeIcon className="ico" icon={faUser} />
                박지환
              </p>
            </div>
            <div className="clssR">
              <div className="clssR_up">
                <p>인원</p>
                <p>0/20</p>
              </div>
              <div className="clssR_down">
                <p>예약가능</p>
              </div>
            </div>
          </li>
          <li>
            <div className="clssL">
              <p>
                <span>
                  <FontAwesomeIcon className="ico" icon={faAlarmClock} />
                  19:30 ~ 20:30
                </span>
              </p>
              <p>19:30</p>
              <p>
                <FontAwesomeIcon className="ico" icon={faUser} />
                박지환
              </p>
            </div>
            <div className="clssR">
              <div className="clssR_up">
                <p>인원</p>
                <p>0/20</p>
              </div>
              <div className="clssR_down">
                <p>예약가능</p>
              </div>
            </div>
          </li>
          <li>
            <div className="clssL">
              <p>
                <span>
                  <FontAwesomeIcon className="ico" icon={faAlarmClock} />
                  20:30 ~ 21:30
                </span>
              </p>
              <p>20:30</p>
              <p>
                <FontAwesomeIcon className="ico" icon={faUser} />
                박지환
              </p>
            </div>
            <div className="clssR">
              <div className="clssR_up">
                <p>인원</p>
                <p>0/20</p>
              </div>
              <div className="clssR_down">
                <p>예약가능</p>
              </div>
            </div>
          </li>
        </ul>
      </section>
    </>
  );
}
export default Apply;
