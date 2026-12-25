import cx from "classnames";
import Image from "next/image";
import { useState } from "react";
import { useSwiper } from "swiper/react";
import zoomDarkIcon from "../../../../../public/zoom-out-map.svg";
import zoomLightIcon from "../../../../../public/zoom-white.png";
import ProjectDetailsModal from "./ProjectDetailsModal";
import { CoverFlowSlideType } from "./types";

interface SlideProps extends CoverFlowSlideType {
  activeSlide: boolean;
  index: number;
}

const Slide = ({
  backgroundGradiant,
  summary,
  activeSlide,
  index,
  details,
  imageContainerClassNames,
  zoomIconTheme = "dark",
}: SlideProps) => {
  const swiper = useSwiper();
  const [allowZoom, setAllowZoom] = useState<boolean>(false);
  const [showDetailedProject, setShowDetailedProject] =
    useState<boolean>(false);

  const handleShowDetailedProject = () => {
    setShowDetailedProject(!showDetailedProject);
  };

  return (
    <>
      <ProjectDetailsModal
        showModal={showDetailedProject}
        closeModal={handleShowDetailedProject}
        {...details}
      />
      <div
        className={cx(
          "w-[48rem] h-[32rem] rounded-3xl flex flex-col items-center justify-end",
          backgroundGradiant
        )}
      >
        <div
          className={cx(
            "bg-white w-[84%] overflow-clip relative h-[88%] rounded-t-3xl flex justify-center items-center transition-all duration-250 ease-in-out",
            {
              "hover:w-[100%] hover:h-[100%] hover:drop-shadow-xl hover:rounded-3xl":
                !!activeSlide,
            },
            imageContainerClassNames
          )}
          onMouseEnter={() => setAllowZoom(true)}
          onMouseLeave={() => setAllowZoom(false)}
        >
          <button
            type="button"
            aria-label={`Open details for ${details.title}`}
            onClick={handleShowDetailedProject}
            // Tab can reach a slide off to the side, so bring it to the middle.
            onFocus={() => swiper.slideTo(index)}
            className={cx(
              "absolute right-10 top-10 z-20 opacity-0 transition-opacity duration-250 ease-in-out focus-visible:opacity-100",
              { "opacity-100": allowZoom && activeSlide }
            )}
          >
            <Image
              src={zoomIconTheme === "dark" ? zoomDarkIcon : zoomLightIcon}
              alt=""
            />
          </button>
          {summary}
        </div>
      </div>
    </>
  );
};

export default Slide;
