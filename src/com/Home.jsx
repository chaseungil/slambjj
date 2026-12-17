// 폰트어썸
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleXmark,
  faShareFromSquare,
} from "@fortawesome/free-regular-svg-icons";

// 스와이퍼
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import Header from "./Header";
import Title from "./Title";
import con01Pic from "../con01Pic";
import con02Notice from "../con02Notice";
import Footer from "./Footer";

function Home() {
  const con02Menu = ["전체", "필독", "알림"];
  return (
    <>
      <Header />
      <div className="visual">
        <Title txt01={"TRAIN\n"} txt02="BEYOND" txt03={"\nLIMITS"} />
      </div>
      <div className="container">
        <section className="con01">
          <div className="wrap">
            <Title txt01={"OUR MAT.\n"} txt02="OUR STORY." />
            <Swiper
              slidesPerView={2.5}
              spaceBetween={10}
              pagination={{
                clickable: true,
              }}
              modules={[Pagination]}
              className="mySwiper"
            >
              {con01Pic.map((item, i) => {
                return (
                  <SwiperSlide>
                    <img key={i} src={item} />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </section>
        <section className="con02">
          <div className="wrap">
            <Title txt01={"ACADEMY.\n"} txt02="NOTICE." />
            <ul className="con02_menu">
              {con02Menu.map((item, i) => {
                return (
                  <li>
                    <button key={i}>{item}</button>
                  </li>
                );
              })}
            </ul>
            <ul className="notice">
              {con02Notice.map((item, i) => {
                return (
                  <li key={i}>
                    <div className="con02_li">
                      <p>{item.ty}</p>
                      <p>{item.date}</p>
                      <p>{item.title}</p>
                      <FontAwesomeIcon
                        className="ico"
                        icon={faShareFromSquare}
                      />
                    </div>
                    <div className="con02_modal">
                      <FontAwesomeIcon className="ico" icon={faCircleXmark} />
                      <p>{item.txt}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
export default Home;
