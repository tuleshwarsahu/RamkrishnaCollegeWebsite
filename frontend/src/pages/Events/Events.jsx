import { events } from "../../Api/services";
import Style from "./Events.module.css";
import parse from "html-react-parser";
import { baseURL } from "../../Api/config";
import { useState, useEffect, useContext } from "react";
import { GlobalContext } from "../../context/Context";
import NavigationPath from "../../components/NavigationPath/NavigationPath";
import { useNavigate } from "react-router-dom";

const Events = () => {
  const [eventsDetails, setEventsDetails] = useState({});
  const [selectedEvent, setSelectedEvent] = useState(null);
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const navigate = useNavigate();

  const fetchEventsDetails = async () => {
    try {
      const response = await events();
      setEventsDetails(response);
    } catch (error) {
      console.error("Error fetching events details:", error);
    }
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Events", path: "/events" },
    ]);
    fetchEventsDetails();
  }, []);

  const truncateTitle = (title) => {
    const words = title?.split("");
    if (words?.length > 26) {
      return words.slice(0, 26).join("") + ".......";
    }
    return title;
  };
  const truncateDescription = (description) => {
    const characters = description?.split("");
    if (windowWidth > 720 && characters?.length > 396) {
      return characters.slice(0, 380).join("") + "......";
    }
    if (windowWidth <= 720 && characters?.length > 110) {
      return characters.slice(0, 110).join("") + "......";
    }
    return description;
  };
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    truncateTitle();
    truncateDescription();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [windowWidth]);

  if (eventsDetails?.events_details?.length === 0)
    return (
      <div className={Style.noDetails}>
        <p className={Style.noDetailText}>No content available</p>
      </div>
    );

  return (
    <div className={Style.mainContainer}>
      <NavigationPath navigationPathArray={navigationPath} />
      <div className={`${Style.pageTitle}`}>Events</div>
      <div className={Style.subContainer}>
        <div className={Style.imageAndtitleAndDescriptionContainer}>
          {eventsDetails?.events_details?.map((data, index) => (
            <div
              className={`${
                selectedEvent && data.id === selectedEvent.id
                  ? Style.highlightedCard
                  : Style.cards
              }`}
              key={index}>
              <div className={Style.imageField}>
                {data.event_image ? (
                  <img
                    src={baseURL + data.event_image}
                    className={Style.all_cards_image}
                  />
                ) : null}
              </div>

              <div className={Style.all_cards_title}>
                {data?.title && parse(truncateTitle(data.title))}
              </div>

              <div className={Style.all_cards_description}>
                {data?.description &&
                  parse(truncateDescription(data.description))}
              </div>
              <div className={Style.viewField}>
                <button
                  className={`${Style.viewButton} ${
                    selectedEvent && data.id === selectedEvent.id
                      ? Style.highlightedViewButton
                      : ""
                  }`}
                  onClick={() => {
                    navigate("/event", { state: data.id });
                  }}
                >
                  <div
                    className={`${
                      selectedEvent && data.id === selectedEvent.id
                        ? Style.highlightedViewText
                        : Style.viewText
                    }`}>
                    View More
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
