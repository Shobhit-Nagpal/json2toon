export function jsonToToon(obj, prefix = "") {
  let result = [];

  if (Array.isArray(obj)) {
    // Check if array contains only primitive objects
    const allObjectsWithPrimitives = obj.every(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        !Array.isArray(item) &&
        Object.values(item).every((v) => v === null || typeof v !== "object"),
    );

    if (allObjectsWithPrimitives && obj.length > 0) {
      const keys = Object.keys(obj[0]).join(",");
      const path = prefix
        ? `${prefix}[${obj.length}]{${keys}}`
        : `[${obj.length}]{${keys}}`;

      // Just the values, no extra numbering
      const valuesList = obj
        .map((item) => {
          return Object.values(item).join(",");
        })
        .join("\n");

      result.push(`${path}:\n${valuesList}`);
    } else {
      // Mixed array, process individually
      obj.forEach((item, i) => {
        result.push(...jsonToToon(item, `${prefix}[${i}]`));
      });
    }
  } else if (obj !== null && typeof obj === "object") {
    Object.entries(obj).forEach(([key, value]) => {
      const newPrefix = prefix ? `${prefix}.${key}` : key;
      result.push(...jsonToToon(value, newPrefix));
    });
  } else {
    result.push(`${prefix}: ${obj}`);
  }

  return result;
}

export function countTokens(text) {
  return Math.ceil(text.replace(/\s/g, "").length / 4);
}
