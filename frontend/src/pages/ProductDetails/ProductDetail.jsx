// Created by Om Shrivastava on 02-08-2024
// Reason : Created a product detail page
import React, { useEffect, useState, useRef, useContext } from "react";
import ProductDetailStyle from "./ProductDetail.module.css";
import config, { baseURL } from "../../Api/config";
import { getProductDetailsApi } from "../../Api/services";
import { IoHome } from "react-icons/io5";
import { FaSortAlphaDown, FaSortAlphaUp } from "react-icons/fa";
import ItemDetailPopup from "./ItemDetailPopup";
import NavigationPath from "../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../context/Context";

export default function ProductDetail() {
  const [categories, setCategories] = useState([]); // Set the all category
  const [itemType, setItemType] = useState([]); // Set the all item type
  const [allItems, setAllItems] = useState([]); // Set the all items
  const [selectedCategory, setSelectedCategory] = useState(null); // Set the selected category
  /**
   * Modified by - Ashish Dewangan on 23-08-2024
   * Reason - To fix navigation path name
   */
  // const [selectedCategoryName, setSelectedCategoryName] =
  //   useState("Finished Products"); // Set the the selected category name
  const [selectedCategoryName, setSelectedCategoryName] = useState(""); // Set the the selected category name
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  /**
   * End of modification by - Ashish Dewangan on 23-08-2024
   * Reason - To fix navigation path name
   */
  const [showAllItems, setShowAllItems] = useState(false); // Set the all items
  const [sortOrder, setSortOrder] = useState("asc"); // Set the usestate for sorting the data
  const [selectedItem, setSelectedItem] = useState(null); // Set the all category
  const itemRefs = useRef({}); // Set the all category

  const selectedItemRefs = useRef({}); // UseRef for selected items

  /**
   * Added by - Ashish Dewangan on 23-08-2024
   * Reason - Defined background colors for cards and method to select background color
   */
  var colorIndex = 0;
  var colors = [
    // "#f59d00",
    "#227fbb",
    "#1aaf5d",
    // "#c23824",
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
  /**
   * End of code addition by - Ashish Dewangan on 23-08-2024
   * Reason - Defined background colors for cards and method to select background color
   */

  // Set the function, where we get the all product details
  useEffect(() => {
    fetchProductDetails();
    handleAllClick();
    window.scrollTo(0, 0);
  }, []);

  /**
   * Added by - Ashish Dewangan on 23-08-2024
   * Reason - To set navigation path
   */
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Products", path: "/product-details" },
      selectedCategoryName?.trim()?.length > 0 && {
        name: selectedCategoryName,
      },
    ]);
  }, [selectedCategoryName]);

  useEffect(() => {
    showAllItems && setSelectedCategoryName("");
  }, [showAllItems]);
  /**
   * End of code addition by - Ashish Dewangan on 23-08-2024
   * Reason - To set navigation path
   */

  // Create a method for when user click the category, set the name by using their id, name and also set the items data
  const handleCategoryClick = (category) => {
    setSelectedCategory(category.id);
    setSelectedCategoryName(category.name);
    setShowAllItems(false);
  };

  // Create a method for when user click the category(All), set the items data
  const handleAllClick = () => {
    setSelectedCategory(null);
    setShowAllItems(true);
  };

  // Addition by Om Shrivastava on 31-07-208-08
  // Reason : API calling of all product details
  const fetchProductDetails = async () => {
    try {
      const response = await getProductDetailsApi();
      setCategories(response.category);
      setItemType(response.item_type);
      setAllItems(response.item);
    } catch (error) {
      console.error("Error fetching homepage details:", error);
    }
  };
  // End of addition by Om Shrivastava on 08-08-2024
  // Reason : API calling of all product details

  const organizedData = categories.map((category) => {
    const subcategoriesForCategory = allItems.filter(
      (subCategory) => subCategory.category === category.id
    );

    const itemTypesForCategory = itemType.map((type) => {
      const itemsForType = subcategoriesForCategory.filter(
        (item) => item.item_type === type.name
      );

      return {
        ...type,
        items: itemsForType,
      };
    });

    return {
      ...category,
      subcategories: subcategoriesForCategory,
      itemTypes: itemTypesForCategory.filter((type) => type.items.length > 0), // Include only item types with items
    };
  });

  const getItemTypesWithItems = () => {
    const itemTypeMap = itemType.reduce((acc, type) => {
      acc[type.name] = {
        ...type,
        items: allItems.filter((item) => item.item_type === type.name),
      };
      return acc;
    }, {});

    return Object.values(itemTypeMap);
  };

  const itemTypesWithItems = getItemTypesWithItems();

  // Toggle between ascending and descending
  const handleSort = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  const sortedCategories = [...categories].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });

  const handleItemClick = (itemTypeName) => {
    if (itemRefs.current[itemTypeName]) {
      itemRefs.current[itemTypeName].scrollIntoView({
        behavior: "smooth", // Use "smooth" for a gradual scroll effect
        block: "start", // Align the top of the element to the top of the viewport
      });
    }
  };

  /**
   * Added by - Ashish Dewangan on 23-08-2024
   * Reason - To go to item area when we click on category
   */
  const goToViewpoint = () => {
    if (window.innerWidth < 721)
      document.getElementById("viewpoint").scrollIntoView({
        behavior: "smooth",
      });
  };
  /**
   * End of code addition by - Ashish Dewangan on 23-08-2024
   * Reason - To go to item area when we click on category
   */

  const handleScrollToItem = (itemId) => {
    if (selectedItemRefs.current[itemId]) {
      selectedItemRefs.current[itemId].scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    // const item = allItems.find((item) => item.id === itemId);
    // setSelectedItem(item);
  };

  const openItemDetailPopup = (itemId) => {
    const item = allItems.find((item) => item.id === itemId);
    setSelectedItem(item);
  };

  const closePopup = () => {
    setSelectedItem(null); // Close the popup
  };

  // console.log(categories);
  // console.log(itemType);
  // console.log(allItems);
  // console.log(organizedData);
  // console.log(itemTypesWithItems);
  // console.log(organizedData);

  /**
   * Added by - Ashish Dewangan on 23-08-2024
   * Reason - To show details not available text
   */
  if (allItems?.length < 1)
    return (
      <p className={ProductDetailStyle.noDetailsAvailableText}>
        No details available
      </p>
    );
  /**
   * End of code addition by - Ashish Dewangan on 23-08-2024
   * Reason - To show details not available text
   */

  return (
    <div className={ProductDetailStyle.mainDivContainer}>
      {/* Modified by - Ashish Dewangan on 23-08-2024
     Reason - To show correct navigation path */}
      {/* <div className={ProductDetailStyle.breadcrumbs}>
        <div
          style={{
            textAlign: "left",
            paddingLeft: "7.3%",
            fontSize: "14px",
            fontFamily: "sans-serif",
          }}
        >
          <IoHome style={{ fontSize: "13px" }} />
          <a href="/" style={{ textDecoration: "none", color: "black" }}>
            {" "}
            Home{" "}
          </a>
          &nbsp;&nbsp;/&nbsp;&nbsp;
          {selectedCategoryName && ` ${selectedCategoryName}`}
        </div>
      </div> */}
      <NavigationPath navigationPathArray={navigationPath} />
      {/* End of modification by - Ashish Dewangan on 23-08-2024
     Reason - To show correct navigation path */}

      <div className={ProductDetailStyle.categoryItemsContainer}>
        <div className={ProductDetailStyle.categoryContainer}>
          <h3 className={ProductDetailStyle.categoryName}>
            Category
            {/* Added by - Ashlekh on 09-09-2024
            Reason - To display sorting icon if more than one category is present */}
            {/* Sorting icon with onClick handler */}
            {sortedCategories?.length > 1 && (
              // End of code - Ashlekh on 09-09-2024
              // Reason - To display sorting icon only if more than one category is present
              <span onClick={handleSort} style={{ cursor: "pointer" }}>
                {sortOrder === "asc" ? (
                  <FaSortAlphaDown
                    style={{ fontSize: "18px", paddingLeft: "5%" }}
                  />
                ) : (
                  <FaSortAlphaUp
                    style={{ fontSize: "18px", paddingLeft: "5%" }}
                  />
                )}
              </span>
            )}
          </h3>

          <ul className={`${ProductDetailStyle.categoriesList}`}>
            {/* Added by - Ashlekh on 09-09-2024
            Reason - To apply condition (if 1 category is created then "All" will not display) */}
            {sortedCategories?.length > 1 ? (
              // End of code - Ashlekh on 09-09-2024
              // Reason - To apply condition (if 1 category is created then "All" will not display)
              <li
                className={
                  !selectedCategory ? ProductDetailStyle.liHoverEffect : ""
                }
                style={{
                  backgroundColor: !selectedCategory ? "#3C3A3A" : "#ffffff",
                  cursor: "pointer",
                }}
              >
                <a
                  className={ProductDetailStyle.insideListcategoryName}
                  style={{
                    color: !selectedCategory ? "#fff" : "black",
                  }}
                  /**
                   * Added by - Ashish Dewangan on 23-08-2024
                   * Reason - To navigate to item details when click on category
                   */
                  onClick={(e) => {
                    goToViewpoint();
                    handleAllClick();
                  }}
                  /**
                   * End of addition by - Ashish Dewangan on 23-08-2024
                   * Reason - To navigate to item details when click on category
                   */
                  key="all"
                >
                  All
                </a>
              </li>
            ) : //    Added by - Ashlekh on 09-09-2024
            // Reason - To apply condition (if 1 category is created then "All" will not display)
            null}
            {/* End of code - Ashlekh on 09-09-2024
            Reason - To apply condition (if 1 category is created then "All" will not display) */}

            {/* {categories.map((category) => { */}
            {sortedCategories.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <li
                  className={
                    !isSelected ? ProductDetailStyle.liHoverEffect : ""
                  }
                  style={{
                    backgroundColor: isSelected ? "#3C3A3A" : "#ffffff",
                    cursor: "pointer",
                  }}
                >
                  <a
                    className={ProductDetailStyle.insideListcategoryName}
                    style={{
                      color: isSelected ? "#fff" : "black",
                    }}
                    /**
                     * Added by - Ashish Dewangan on 23-08-2024
                     * Reason - To navigate to item details when click on category
                     */
                    onClick={(e) => {
                      goToViewpoint();
                      handleCategoryClick(category);
                    }}
                    /**
                     * End of addition by - Ashish Dewangan on 23-08-2024
                     * Reason - To navigate to item details when click on category
                     */
                    key={category.id}
                  >
                    {category.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* * Added by - Ashish Dewangan on 23-08-2024
         * Reason - To navigate to item details when click on category */}

        <div id="viewpoint"></div>
        {/* * End of addition by - Ashish Dewangan on 23-08-2024
         * Reason - To navigate to item details when click on category */}
        <div
          className={ProductDetailStyle.itemTypeItemsContainer}
          // style={{ border: "1px solid yellow" }}
        >
          <div
            // style={{ border: "1px solid red" }}
            className={ProductDetailStyle.allItemsContainer}
          >
            <div
              className={ProductDetailStyle.subAllItemsContainer}
              style={{
                // border: "1px solid green",
                display: "flex",
                // justifyContent: "space-between",

                gap: "3%",
              }}
            >
              {itemType.map(
                (item_type) =>
                  item_type.item_variants.length > 0 && (
                    <div
                      className={ProductDetailStyle.itemTypeContainer}
                      onClick={() => handleItemClick(item_type.name)}
                      ref={(el) => (itemRefs.current[item_type.name] = el)}
                      style={{ backgroundColor: getColor() }}
                    >
                      {/* <img
                    height="30px"
                    alt="Noo"
                    src={config.baseURL + item_type?.logo}
                  /> */}
                      <img
                        height="30px"
                        src={
                          item_type?.logo?.length > 0
                            ? baseURL + item_type.logo
                            : "medicine_1.png"
                        }
                      />
                      <div className={ProductDetailStyle.itemTypeText}>
                        {item_type.name}
                      </div>
                    </div>
                  )
              )}
            </div>
          </div>

          {showAllItems && (
            <div
              className={ProductDetailStyle.allItemTypesData}
              style={{ paddingTop: "2%" }}
            >
              {itemTypesWithItems.map(
                (itemType) =>
                  itemType.items.length > 0 && (
                    <div
                      key={itemType.id}
                      ref={(el) => (itemRefs.current[itemType.name] = el)}
                    >
                      <div
                        key={itemType.id}
                        className={
                          ProductDetailStyle.insideItemContainerItemTypeName
                        }
                      >
                        {itemType.name}
                      </div>

                      <div className={ProductDetailStyle.itemTypeRow}>
                        {itemType.items.map((item) => (
                          <div
                            key={item.id}
                            className={
                              ProductDetailStyle.insideItemContainerItemName
                            }
                            // ref={(el) => (selectedItemRefs.current[item.id] = el)}
                            // onClick={() => handleScrollToItem(item.id)}
                            onClick={() => openItemDetailPopup(item.id)}
                          >
                            {item.name}
                          </div>
                        ))}
                      </div>
                    </div>
                  )
              )}
            </div>
          )}

          {!showAllItems && selectedCategory && (
            <div>
              {organizedData
                .filter((category) =>
                  selectedCategory ? category.id === selectedCategory : true
                )
                .map((category) => (
                  <div key={category.id}>
                    <div
                      className={
                        ProductDetailStyle.insideItemContainerCategoryName
                      }
                    >
                      {category.name}
                    </div>
                    {category.itemTypes.map((item_type) => (
                      <>
                        <div
                          key={item_type.id}
                          className={
                            ProductDetailStyle.insideItemContainerItemTypeName
                          }
                        >
                          {item_type.name}
                        </div>
                        <div className={ProductDetailStyle.itemTypeRow}>
                          {item_type.items.map((item) => (
                            <div
                              key={item.id}
                              className={
                                ProductDetailStyle.insideItemContainerItemName
                              }
                              ref={(el) =>
                                (selectedItemRefs.current[item.id] = el)
                              }
                              onClick={() => openItemDetailPopup(item.id)}
                            >
                              {item.name}
                            </div>
                          ))}
                        </div>
                      </>
                    ))}
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
      {selectedItem && (
        <ItemDetailPopup item={selectedItem} onClose={closePopup} />
      )}
    </div>
  );
}
