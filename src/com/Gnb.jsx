// 폰트어썸
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faQrcode,
  faArrowUpWideShort,
} from "@fortawesome/free-solid-svg-icons";
import {
  faHouse,
  faCalendar,
  faUser,
} from "@fortawesome/free-regular-svg-icons";

import { Routes, Route, Link } from "react-router-dom";
function Gnb() {
  return (
    <ul className="gnb">
      <li>
        <Link to="/">
          <FontAwesomeIcon className="ico" icon={faHouse} />
          HOME
        </Link>
      </li>
      <li>
        <Link to="/apply">
          <FontAwesomeIcon className="ico" icon={faCalendar} />
          수강신청
        </Link>
      </li>
      <li>
        <FontAwesomeIcon className="ico" icon={faQrcode} />
        출석체크
      </li>
      <li>
        <Link to="/grade">
          <FontAwesomeIcon className="ico" icon={faArrowUpWideShort} />
          승급현황
        </Link>
      </li>
      <li>
        <Link to="/info">
          <FontAwesomeIcon className="ico" icon={faUser} />
          MY
        </Link>
      </li>
    </ul>
  );
}

export default Gnb;
