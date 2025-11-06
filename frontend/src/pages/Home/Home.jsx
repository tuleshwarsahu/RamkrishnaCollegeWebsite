import { useContext, useEffect, useState } from "react";
import homeStyle from "./Home.module.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { GlobalContext } from "../../context/Context";
import { homepage } from "../../Api/services";
import config, { baseURL } from "../../Api/config";
import { FaCheck } from "react-icons/fa";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ReactPlayer from "react-player";
import parse from "html-react-parser";
import { IoStar } from "react-icons/io5";
import Marquee from "react-fast-marquee";

const Home = (props) => {
  const [homepageDetails, setHomepageDetails] = useState(null);
  const [whyUsStrength, setWhyUsStrength] = useState({});
  const [whyUsPointers, setWhyUsPointers] = useState([]);
  const [itemTypes, setItemTypes] = useState([]);
  const [companyGroup, setCompanyGroup] = useState([]);
  const [galleryVideo, setGalleryVideo] = useState([]);

  var colorIndex = 0;
  const [homePageCustomerAndProduct, setHomePageCustomerAndProduct] = useState(
    {}
  );
  const [homePageDropDown, setHomePageDropDown] = useState([]);
  const [openDropDown, setOpenDropDown] = useState(-1);
  const [isToggled, setIsToggled] = useState(false);

  const navigate = useNavigate();
  const { user, setUser } = useContext(GlobalContext);

  const [isLoading, setIsLoading] = useState(true);

  const [companyGroupBanner, setCompanyGroupBanner] = useState([]);
  const [customerAndProductImages, setCustomerAndProductImages] = useState([]);
  const [homePageImageAndDescription, setHomePageImageAndDescription] =
    useState([]);
  // Added by - Ashlekh on 12-04-2025
  // Reason - useState to store marquee text
  const [marqueeText, setMarqueeText] = useState("");
  // End of code - Ashlekh on 12-04-2025
  // Reason - useState to store marquee text
  const [youtubeSectionBackgroundImage, setYoutubeSectionBackgroundImage] =
    useState({});
  var colors = [
    "#227fbb",
    "#1aaf5d",
    "#8f3faf",
    "#2b3e51",
    "#00a185",
    "#f2c500",
  ];

  const getColor = () => {
    if (colorIndex < 6) {
      var color = colors[colorIndex];
      colorIndex++;
      return color;
    } else {
      colorIndex = 0;
      var color = colors[colorIndex];
      colorIndex++;

      return color;
    }
  };

  const [sliderRef, instanceRef] = useKeenSlider({
    breakpoints: {
      "(min-width: 0px)": {
        slides: { perView: 1, spacing: 5 },
      },
      "(min-width: 250px)": {
        slides: { perView: 2, spacing: 10 },
      },
      "(min-width: 300px)": {
        slides: { perView: 2, spacing: 40 },
      },
      "(min-width:350px)": {
        slides: { perView: 3, spacing: 10 },
      },
      "(min-width: 450px)": {
        slides: { perView: 4, spacing: 5 },
      },
      "(min-width: 800px)": {
        slides: { perView: 5, spacing: 10 },
      },
      "(min-width: 1000px)": {
        slides: { perView: 6, spacing: 10 },
      },
      "(min-width: 1200px)": {
        slides: { perView: 7, spacing: 5 },
      },
      "(min-width: 1400px)": {
        slides: { perView: 8, spacing: 5 },
      },
    },
    slides: { perView: 2 },
    loop: true,
  });

  const fetchData = async () => {
    try {
      const response = await homepage();
      setHomepageDetails(response.homepage_details);
      setWhyUsStrength(response.why_us_strength);
      setWhyUsPointers(response.why_us_pointers);
      setItemTypes(response.item_types);
      setCompanyGroup(response?.company_group);
      setGalleryVideo(response?.gallery_video);
      setHomePageCustomerAndProduct(response?.home_page_customer_and_product);
      setHomePageDropDown(response?.home_page_drop_down);
      setCompanyGroupBanner(response?.home_page_link_image);
      const customerAndProductImageArray = [
        response?.home_page_customer_and_product?.image,
        response?.home_page_customer_and_product?.image2,
        response?.home_page_customer_and_product?.image3,
        response?.home_page_customer_and_product?.image4,
        response?.home_page_customer_and_product?.image5,
      ].filter((img) => img);
      setCustomerAndProductImages(customerAndProductImageArray);
      setHomePageImageAndDescription(response?.home_page_image_and_description);
      setYoutubeSectionBackgroundImage(response?.setting_details);
      // Added by - Ashlekh on 12-04-2025
      // Reason - To store text for marquee
      setMarqueeText(response?.setting_details?.marquee);
      // End of code - Ashlekh on 12-04-2025
      // Reason - To store text for marquee
    } catch (error) {
      console.error("Error fetching homepage details:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchData();
  }, []);

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 2,
      slidesToSlide: 1,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1201 },
      items: 3,
      slidesToSlide: 1,
    },
    tablet: {
      breakpoint: { max: 1200, min: 1101 },
      items: 3,
      slidesToSlide: 2,
    },
    tablet2: {
      breakpoint: { max: 1100, min: 901 },
      items: 2,
      slidesToSlide: 2,
    },
    tablet3: {
      breakpoint: { max: 900, min: 721 },
      items: 2,
      slidesToSlide: 2,
    },
    mobile: {
      breakpoint: { max: 720, min: 601 },
      items: 2,
      slidesToSlide: 1,
    },
    mobile2: {
      breakpoint: { max: 600, min: 0 },
      items: 1,
      slidesToSlide: 1,
    },
  };

  const toggleAnswer = (index) => {
    if (openDropDown === index) {
      setIsToggled(!isToggled);
      setOpenDropDown(null);
    } else {
      setOpenDropDown(index);
      setIsToggled(true);
    }
  };
  useEffect(() => {
    const interval = setInterval(() => {
      instanceRef.current?.next();
    }, 3000);

    return () => clearInterval(interval);
  }, [instanceRef]);

  const responsive2 = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 1,
      slidesToSlide: 1,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1201 },
      items: 1,
      slidesToSlide: 1,
    },
    tablet: {
      breakpoint: { max: 1200, min: 1101 },
      items: 1,
      slidesToSlide: 1,
    },
    tablet2: {
      breakpoint: { max: 1100, min: 901 },
      items: 1,
      slidesToSlide: 1,
    },
    tablet3: {
      breakpoint: { max: 900, min: 721 },
      items: 1,
      slidesToSlide: 1,
    },
    mobile: {
      breakpoint: { max: 720, min: 601 },
      items: 1,
      slidesToSlide: 1,
    },
    mobile2: {
      breakpoint: { max: 600, min: 0 },
      items: 1,
      slidesToSlide: 1,
    },
  };

  const responsiveCustomerAndProductImages = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 1,
      slidesToSlide: 1,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 1,
      slidesToSlide: 1,
    },
    tablet: {
      breakpoint: { max: 1024, min: 721 },
      items: 1,
      slidesToSlide: 1,
    },
    mobile: {
      breakpoint: { max: 720, min: 0 },
      items: 1,
      slidesToSlide: 1,
    },
  };

  const isMobile = () => window.innerWidth <= 768;
  const [mobileView, setMobileView] = useState(isMobile());

  useEffect(() => {
    const handleResize = () => setMobileView(isMobile());
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {isLoading ? (
        <div className={homeStyle.loaderContent}>
          <img style={{ height: "30vh" }} src="adyant_loader.gif" />
        </div>
      ) : (
        <div className={homeStyle.mainContainer}>
          {/* Added by - Ashlekh on 12-04-2025
          Reason - To show marquee  */}
          {marqueeText && (
            <div className={`${homeStyle.marqueeTextContainer}`}>
              <Marquee>{marqueeText}</Marquee>
            </div>
          )}
          {/* End of code - Ashlekh on 12-04-2025
          Reason - To show marquee */}
          {homepageDetails?.length > 0 ? (
            <Carousel
              responsive={responsive2}
              className={`${homeStyle.homePageBannerImageAndVideo}`}
              showDots={homepageDetails?.length > 1 ? true : false}
              autoPlay={true}
              infinite={true}
              autoPlaySpeed={5000}
            >
              {homepageDetails?.map((item, index) => (
                <div key={index}>
                  {/\.(mp4|mkv|webm|avi|mov|flv|wmv)$/i.test(
                    item.banner_video_file
                  ) ? (
                    <video
                      autoPlay
                      muted
                      loop
                      className={homeStyle.banner_video}
                    >
                      <source
                        src={`${baseURL}${item.banner_video_file}`}
                        type={`video/${item.banner_video_file
                          .split(".")
                          .pop()}`}
                      />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img
                      src={`${baseURL}${item.banner_video_file}`}
                      alt={`Banner ${index + 1}`}
                      className={homeStyle.banner_image}
                    />
                  )}
                </div>
              ))}
            </Carousel>
          ) : null}
          {itemTypes?.length > 0 && (
            <div className={homeStyle.itemTypesSection}>
              <div
                ref={sliderRef}
                className={`keen-slider ${
                  itemTypes.length <= (mobileView ? 3 : 8)
                    ? "center-slider"
                    : "default-slider"
                }`}
              >
                {itemTypes.map((itemType, index) => {
                  if (itemType.is_active == true) {
                    return (
                      <Link
                        className={homeStyle.productListLink}
                        to={"/all-products"}
                        rel="noopener noreferrer"
                      >
                        <div className="keen-slider__slide">
                          <div className={homeStyle.productList}>
                            <div
                              className={homeStyle.itemType}
                              style={{ backgroundColor: getColor() }}
                            >
                              <img
                                className={homeStyle.itemTypeImage}
                                src={
                                  itemType?.logo?.length > 0
                                    ? baseURL + itemType.logo
                                    : "product_type_default_image2_removebg.png"
                                }
                              />
                              <div className={homeStyle.itemTypeName}>
                                {itemType.name}
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  }
                })}
              </div>
            </div>
          )}

          <div className={`${homeStyle.customerAndProduct}`}>
            {homePageCustomerAndProduct.title ||
            homePageCustomerAndProduct?.title?.trim()?.length > 0 ? (
              <div className={`${homeStyle.customerAndProductTitle}`}></div>
            ) : null}
            <div className={`${homeStyle.customerAndProductContainer}`}>
              <div className={`${homeStyle.customerAndProductSubContainer}`}>
                <div className={`${homeStyle.homePageImageSlider}`}>
                  <Carousel
                    responsive={responsiveCustomerAndProductImages}
                    arrows={true}
                  >
                    {customerAndProductImages?.map((image, index) => {
                      return (
                        <div key={index}>
                          <img
                            className={`${homeStyle.customerAndProductImage}`}
                            src={config.baseURL + image}
                            alt=""
                          />
                        </div>
                      );
                    })}
                  </Carousel>
                </div>
                <div className={`${homeStyle.descriptionContainer}`}>
                  {parse(homePageCustomerAndProduct?.description)}
                </div>
              </div>
              <div className={`${homeStyle.dropDownContainer}`}>
                {homePageDropDown?.map((item, index) => (
                  <div
                    key={index}
                    className={`${homeStyle.dropDownSubContainer}`}
                  >
                    <div className={`${homeStyle.titleContainer}`}>
                      <div
                        className={`${homeStyle.dropdownTitle}`}
                        onClick={() => toggleAnswer(index)}
                      >
                        <div
                          className={`${homeStyle.titleSubContainer} ${
                            openDropDown === index && isToggled
                              ? homeStyle.active
                              : homeStyle.inactive
                          }`}
                        >
                          <div> {item.title} </div>
                          <div className={`${homeStyle.iconContainer}`}>
                            {openDropDown === index ? "-" : "+"}
                          </div>
                        </div>
                      </div>
                    </div>
                    {openDropDown === index && (
                      <div
                        className={`${homeStyle.dropDownDescriptionContainer}`}
                      >
                        <img
                          className={`${homeStyle.dropDownDescriptionImage}`}
                          // src={
                          //   item?.image
                          //     ? `${config.baseURL + item?.image}`
                          //     :
                          //       "/homepage_dropdown_1.jpeg"
                          // }
                          src={`${config.baseURL + item?.image}`}
                          alt=""
                        />
                        <div className={`${homeStyle.dropDownDescription}`}>
                          {parse(item?.description)}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* {companyGroup?.length > 0 ? (
            <div className={`${homeStyle.companyGroup}`}>
              <div className={`${homeStyle.title}`}>9M GROUP OF COMPANY</div>
              <div className={`${homeStyle.imageContainer}`}>
                {companyGroup.map((item, index) => (
                  <div key={index} className={`${homeStyle.imageSubContainer}`}>
                    <img
                      className={`${homeStyle.image}`}
                      src={config.baseURL + item?.image}
                      alt=""
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null} */}
          {companyGroupBanner?.length > 0 ? (
            <div className={`${homeStyle.companyGroupBannerContainer}`}>
              <Carousel responsive={responsive2}>
                {companyGroupBanner?.map((item, index) => {
                  return item?.link || item?.link?.trim()?.length > 0 ? (
                    <Link
                      style={{ display: "block" }}
                      to={item?.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      key={index}
                    >
                      <img
                        className={`${homeStyle.companyGroupBanner}`}
                        src={config.baseURL + item?.image}
                        alt=""
                      />
                    </Link>
                  ) : (
                    <img
                      key={index}
                      className={`${homeStyle.companyGroupBanner}`}
                      src={config.baseURL + item?.image}
                      alt=""
                    />
                  );
                })}
              </Carousel>
            </div>
          ) : null}

          {homePageImageAndDescription?.map((item, index) => {
            return (
              <div
                key={index}
                style={{
                  backgroundImage:
                    "url(" + baseURL + item.background_image + ")",
                }}
                className={`${homeStyle.homePageImageAndDescriptionContainer}`}
              >
                {window.innerWidth >= 720 ? (
                  <div
                    className={`${homeStyle.homePageImageAndDescriptionSubContainer}`}
                  >
                    <img
                      className={`${homeStyle.homePageImage}`}
                      src={config.baseURL + item?.image}
                      alt=""
                      style={{ order: index % 2 === 0 ? 0 : 1 }}
                    />
                    <div
                      className={`${homeStyle.homePageDescriptionContainer}`}
                      style={{ order: index % 2 === 0 ? 1 : 0 }}
                    >
                      <div
                        className={`${homeStyle.homePageImageAndDescriptionTitle}`}
                      >
                        {item?.title}
                      </div>
                      <div>{parse(item?.description)}</div>
                    </div>
                  </div>
                ) : (
                  <div
                    className={`${homeStyle.homePageImageAndDescriptionSubContainer}`}
                  >
                    <img
                      className={`${homeStyle.homePageImage}`}
                      src={config.baseURL + item?.image}
                      alt=""
                    />
                    <div
                      className={`${homeStyle.homePageDescriptionContainer}`}
                      style={{ order: index % 2 === 0 ? 1 : 0 }}
                    >
                      <div
                        className={`${homeStyle.homePageImageAndDescriptionTitle}`}
                      >
                        {item?.title}
                      </div>
                      <div>{parse(item?.description)}</div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div
            className={`${homeStyle.videoContainer}`}
            style={{
              backgroundImage:
                "url(" +
                baseURL +
                youtubeSectionBackgroundImage.home_page_youtube_section_background_image +
                ")",
            }}
          >
            <div className={`${homeStyle.videoTitle}`}>
              {/* Meet your local farmers and learn how our fresh taste is delivered
              to your table. */}
              {/* Explore A2 Milk Research Corporation: Innovating and Representing Across Diverse Platforms */}
              Featured Videos
            </div>
            <div className={`${homeStyle.videoSubTitle}`}>
              {/* Click on the videos below for the full story. */}
              Stay Updated with latest events and activites
            </div>
            <div className={`${homeStyle.videoSubContainer}`}>
              <Carousel responsive={responsive}>
                {galleryVideo?.map((item, index) => {
                  return (
                    <div key={index}>
                      <ReactPlayer
                        className={`${homeStyle.video}`}
                        url={item?.video}
                        controls={true}
                        width={330}
                        height={200}
                      />
                    </div>
                  );
                })}
              </Carousel>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
