const base = require("./app.json");

module.exports = () => {
  const projectId =
    process.env.EAS_PROJECT_ID || "4a5a9396-86c1-474d-9fd1-96e99d0fdada";

  return {
    ...base.expo,
    extra: {
      ...(base.expo.extra || {}),
      eas: {
        ...(base.expo.extra?.eas || {}),
        projectId,
      },
    },
  };
};
