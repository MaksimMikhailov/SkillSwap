import { useSelector } from "react-redux";
import styles from "./filter.module.css";
import type { RootState } from "../../../services/store";
import chevronDown from "../../../shared/icon/assets/chevron-down.svg";
import { useState } from "react";
interface PropsFilters {
  onChange: (value: FiltersChangeMod) => void;
  filters: FiltersChangeMod;
}
export interface FiltersChangeMod {
  skillType: string;
  categoryIds: string[];
  subCategory: string[];
  gender: string;
  cityIds: string[];
}
export function Filter({ onChange, filters }: PropsFilters) {
  const { category, city } = useSelector((state: RootState) => state.user);
  const [visibleCount, setVisibleCount] = useState({
    categories: 3,
    city: 5,
  });
  const [switchBtn, setSwitchBtn] = useState({
    categories: false,
    city: false,
  });
  const [openSubCategory, setOpenSubCategory] = useState<string[]>([]);

  return (
    <aside>
      <form className={styles.form}>
        <h1 className={styles.titlesFilters}>Фильтры</h1>
        <div className={`${styles.radio} ${styles.active} `}>
          {[
            {
              value: "Всё",
              id: "all",
            },
            { value: "Хочу научиться", id: "learn" },
            { value: "Могу научить", id: "teach" },
          ].map((el) => (
            <label
              htmlFor={el.id}
              key={el.id}
              className={filters.skillType === el.id ? styles.activeRadio : ""}
            >
              <input
                type="radio"
                value={el.value}
                id={el.id}
                name="skills"
                onChange={() => {
                  onChange({ ...filters, skillType: el.id });
                }}
              />
              {el.value}
            </label>
          ))}
        </div>
        <div className={styles.checkbox}>
          <h2 className={styles.titles}>Навыки</h2>
          {category.slice(0, visibleCount.categories).map((el) => (
            <>
              <label
                htmlFor={`category-${el.id}`}
                key={`category-${el.id}`}
                className={`
                  ${
                    filters.categoryIds.includes(el.id)
                      ? styles.activeCheckBox
                      : ""
                  }
                  ${styles.labelFilters}
               `}
              >
                <input
                  type="checkbox"
                  value={el.name}
                  id={`category-${el.id}`}
                  name="categories"
                  onClick={() => {
                    setOpenSubCategory((prev) =>
                      prev.includes(el.id)
                        ? prev.filter((id) => id !== el.id)
                        : [...prev, el.id],
                    );
                  }}
                  onChange={() => {
                    let result = el.subcategories.map((item) => item.id);
                    if (filters.categoryIds.includes(el.id)) {
                      result = filters.subCategory.filter(
                        (id) => !result.includes(id),
                      );
                    }
                    onChange({
                      ...filters,
                      categoryIds: filters.categoryIds.includes(el.id)
                        ? filters.categoryIds.filter((id) => id !== el.id)
                        : [...filters.categoryIds, el.id],
                      subCategory: [...result, ...filters.subCategory],
                    });
                  }}
                />
                {el.name}
                <img
                  src={chevronDown}
                  alt=""
                  className={styles.hidden}
                  style={{
                    rotate: openSubCategory.includes(el.id) ? "180deg" : "0deg",
                  }}
                />
              </label>
              {openSubCategory.includes(el.id) &&
                el.subcategories.map((el) => (
                  <div className={styles.subCategoryiesWrap}>
                    <label
                      htmlFor={`subcategory-${el.id}`}
                      key={`subcategory-${el.id}`}
                      className={`
                  ${
                    filters.subCategory.includes(el.id)
                      ? styles.activeCheckBox
                      : ""
                  }
                  ${styles.labelFilters}
               `}
                    >
                      <input
                        type="checkbox"
                        value={el.name}
                        id={`subcategory-${el.id}`}
                        name="subcategories"
                        onChange={() => {
                          let result;
                          if (filters.subCategory.includes(el.id)) {
                            result = filters.subCategory.filter(
                              (id) => id !== el.id,
                            );
                          } else {
                            result = [...filters.subCategory];
                            result.push(el.id);
                          }
                          onChange({ ...filters, subCategory: result });
                        }}
                      />
                      {el.name}
                    </label>
                  </div>
                ))}
            </>
          ))}
          <button
            className={`${styles.moreCategory} ${switchBtn.categories ? styles.active : ""}`}
            onClick={(e) => {
              e.preventDefault();
              if (visibleCount.categories === 3)
                setVisibleCount({
                  ...visibleCount,
                  categories: category.length,
                });
              else
                setVisibleCount({
                  ...visibleCount,
                  categories: 3,
                });
              setSwitchBtn({ ...switchBtn, categories: !switchBtn.categories });
            }}
          >
            Все категории <img src={chevronDown} alt="" />
          </button>
        </div>
        <div className={styles.gender}>
          <h3 className={styles.titles}>Пол автора</h3>
          {[
            {
              value: "Не имеет значения",
              id: "none",
            },
            { value: "Мужской", id: "male" },
            { value: "Женский", id: "female" },
          ].map((el) => (
            <label
              htmlFor={`city-${el.id}`}
              key={el.id}
              className={filters.gender === el.id ? styles.activeRadio : ""}
            >
              <input
                type="radio"
                value={el.value}
                id={`city-${el.id}`}
                name="gender"
                onChange={() => {
                  onChange({ ...filters, gender: el.id });
                }}
              />
              {el.value}
            </label>
          ))}
        </div>
        <div className={styles.city}>
          <h3 className={styles.titles}>Город</h3>
          {city.slice(0, visibleCount.city).map((el) => (
            <>
              <label
                htmlFor={el.id}
                key={el.id}
                className={
                  filters.cityIds.includes(el.id) ? styles.activeCheckBox : ""
                }
                onChange={() => {
                  let result;
                  if (filters.cityIds.includes(el.id)) {
                    result = filters.cityIds.filter((id) => id !== el.id);
                  } else {
                    result = [...filters.cityIds];
                    result.push(el.id);
                  }
                  onChange({ ...filters, cityIds: result });
                }}
              >
                <input
                  type="checkbox"
                  value={el.name}
                  id={el.id}
                  name="citys"
                />
                {el.name}
              </label>
            </>
          ))}
          <button
            className={`${styles.moreCategory} ${switchBtn.city ? styles.active : ""}`}
            onClick={(e) => {
              e.preventDefault();
              if (visibleCount.city === 5)
                setVisibleCount({
                  ...visibleCount,
                  city: city.length,
                });
              else
                setVisibleCount({
                  ...visibleCount,
                  city: 5,
                });
              setSwitchBtn({
                ...switchBtn,
                city: !switchBtn.city,
              });
            }}
          >
            Все города <img src={chevronDown} alt="" />
          </button>
        </div>
      </form>
    </aside>
  );
}
