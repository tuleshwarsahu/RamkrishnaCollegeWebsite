import { useContext, useEffect, useState } from "react";
import style from "./blog.module.css";
import { getBlogDetailsApi } from "../../Api/services";
import config from "../../Api/config";
import { Link } from "react-router-dom";
import parse from "html-react-parser";
import { GlobalContext } from "../../context/Context";
import NavigationPath from "../../components/NavigationPath/NavigationPath";

const Blog = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [blogData, setBlogData] = useState([]);
  const [showContent, setShowContent] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    blogDetails();
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "News", path: "/blog" },
    ]);
  }, []);
  const blogDetails = async () => {
    try {
      const response = await getBlogDetailsApi();
      setBlogData(response?.blog);
    } catch (error) {
      console.error("Error fetching blog details:", error);
    } finally {
      setShowContent(true);
    }
  };
  return (
    <>
      {showContent ? (
        <div>
          <div className={`${style.mainContainer}`}>
            <NavigationPath navigationPathArray={navigationPath} />
            {blogData?.length > 0 ? (
              <div className={style.pageTitle}>News</div>
            ) : (
              <p className={style.noDetailsAvailableText}>
                No details available
              </p>
            )}
            {blogData?.length > 0 ? (
              <div className={`${style.subContainer}`}>
                {blogData?.map((item, index) => {
                  return (
                    <div
                      className={`${style.imageAndDescriptionContainer}`}
                      key={index}>
                      <div className={`${style.imageContainer}`}>
                        <img
                          src={config.baseURL + item?.image}
                          alt=""
                          className={`${style.image}`}
                        />
                      </div>
                      <div className={`${style.titleContainer}`}>
                        {item?.title}
                      </div>
                      <div className={`${style.readMore}`}>
                        <Link
                          to={"/news_detailed"}
                          state={item?.id}
                          className={`${style.navigationLink}`}>
                          Read more
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="adyant_loader.gif" />
        </div>
      )}
    </>
  );
};
export default Blog;
