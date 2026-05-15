sap.ui.define([
  "sap/m/MessageToast"
], (MessageToast) => {
  "use strict";

  return {
    onOpenAnalytics: () => {
      const baseUrl = window.location.origin;
      window.open(`${baseUrl}/skill-dashboard/webapp/index.html`, "_blank");
      MessageToast.show("Opening Skills Analytics...");
    }
  };
});
