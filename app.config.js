const base = require("./app.json");

module.exports = () => {
  const projectId = process.env.EAS_PROJECT_ID;
  return {
    ...base.expo,
    extra: {
      ...(base.expo.extra || {}),
      ...(projectId ? { eas: { ...(base.expo.extra?.eas || {}), projectId } } : {}),
    },
  };
};
