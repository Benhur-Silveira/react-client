export const css = (classes = "") => {
  const styles = {};

  const rules = [
    // WIDTH
    {
      regex: /(^|\s)w-\[(.*?)\]/g,
      property: "width",
    },
    {
      regex: /(^|\s)min-w-\[(.*?)\]/g,
      property: "minWidth",
    },
    {
      regex: /(^|\s)max-w-\[(.*?)\]/g,
      property: "maxWidth",
    },

    // HEIGHT
    {
      regex: /(^|\s)h-\[(.*?)\]/g,
      property: "height",
    },
    {
      regex: /(^|\s)min-h-\[(.*?)\]/g,
      property: "minHeight",
    },
    {
      regex: /(^|\s)max-h-\[(.*?)\]/g,
      property: "maxHeight",
    },

    // MARGIN
    {
      regex: /(^|\s)m-\[(.*?)\]/g,
      property: "margin",
    },
    {
      regex: /(^|\s)mt-\[(.*?)\]/g,
      property: "marginTop",
    },
    {
      regex: /(^|\s)mr-\[(.*?)\]/g,
      property: "marginRight",
    },
    {
      regex: /(^|\s)mb-\[(.*?)\]/g,
      property: "marginBottom",
    },
    {
      regex: /(^|\s)ml-\[(.*?)\]/g,
      property: "marginLeft",
    },
    {
      regex: /(^|\s)mx-\[(.*?)\]/g,
      property(value) {
        styles.marginLeft = value;
        styles.marginRight = value;
      },
    },
    {
      regex: /(^|\s)my-\[(.*?)\]/g,
      property(value) {
        styles.marginTop = value;
        styles.marginBottom = value;
      },
    },

    // PADDING
    {
      regex: /(^|\s)p-\[(.*?)\]/g,
      property: "padding",
    },
    {
      regex: /(^|\s)pt-\[(.*?)\]/g,
      property: "paddingTop",
    },
    {
      regex: /(^|\s)pr-\[(.*?)\]/g,
      property: "paddingRight",
    },
    {
      regex: /(^|\s)pb-\[(.*?)\]/g,
      property: "paddingBottom",
    },
    {
      regex: /(^|\s)pl-\[(.*?)\]/g,
      property: "paddingLeft",
    },
    {
      regex: /(^|\s)px-\[(.*?)\]/g,
      property(value) {
        styles.paddingLeft = value;
        styles.paddingRight = value;
      },
    },
    {
      regex: /(^|\s)py-\[(.*?)\]/g,
      property(value) {
        styles.paddingTop = value;
        styles.paddingBottom = value;
      },
    },

    // BORDER RADIUS
    {
      regex: /(^|\s)rounded-\[(.*?)\]/g,
      property: "borderRadius",
    },

    // GAP
    {
      regex: /(^|\s)gap-\[(.*?)\]/g,
      property: "gap",
    },

    // FONT SIZE
    {
      regex: /(^|\s)text-\[(.*?)\]/g,
      property: "fontSize",
    },

    // LINE HEIGHT
    {
      regex: /(^|\s)leading-\[(.*?)\]/g,
      property: "lineHeight",
    },

    // LETTER SPACING
    {
      regex: /(^|\s)tracking-\[(.*?)\]/g,
      property: "letterSpacing",
    },

    // POSITION
    {
      regex: /(^|\s)top-\[(.*?)\]/g,
      property: "top",
    },
    {
      regex: /(^|\s)right-\[(.*?)\]/g,
      property: "right",
    },
    {
      regex: /(^|\s)bottom-\[(.*?)\]/g,
      property: "bottom",
    },
    {
      regex: /(^|\s)left-\[(.*?)\]/g,
      property: "left",
    },

    // Z INDEX
    {
      regex: /(^|\s)z-\[(.*?)\]/g,
      property: "zIndex",
    },

    // FLEX BASIS
    {
      regex: /(^|\s)basis-\[(.*?)\]/g,
      property: "flexBasis",
    },

    // BACKGROUND
    {
      regex: /(^|\s)bg-\[(.*?)\]/g,
      property: "background",
    },

    // COLOR
    {
      regex: /(^|\s)color-\[(.*?)\]/g,
      property: "color",
    },

    // BORDER
    {
      regex: /(^|\s)border-\[(.*?)\]/g,
      property: "border",
    },

    // BOX SHADOW
    {
      regex: /(^|\s)shadow-\[(.*?)\]/g,
      property: "boxShadow",
    },

    // OPACITY
    {
      regex: /(^|\s)opacity-\[(.*?)\]/g,
      property: "opacity",
    },

    // TRANSFORM
    {
      regex: /(^|\s)translate-x-\[(.*?)\]/g,
      property(value) {
        styles.transform = `${styles.transform || ""} translateX(${value})`;
      },
    },
    {
      regex: /(^|\s)translate-y-\[(.*?)\]/g,
      property(value) {
        styles.transform = `${styles.transform || ""} translateY(${value})`;
      },
    },
    {
      regex: /(^|\s)scale-\[(.*?)\]/g,
      property(value) {
        styles.transform = `${styles.transform || ""} scale(${value})`;
      },
    },
    {
      regex: /(^|\s)rotate-\[(.*?)\]/g,
      property(value) {
        styles.transform = `${styles.transform || ""} rotate(${value})`;
      },
    },
  ];

  let cleanClasses = classes;

  rules.forEach(({ regex, property }) => {
    cleanClasses = cleanClasses.replace(regex, (_, space, value) => {
      if (typeof property === "function") {
        property(value);
      } else {
        styles[property] = value;
      }

      return space || "";
    });
  });

  return {
    className: cleanClasses.trim().replace(/\s+/g, " "),
    style: styles,
  };
};
