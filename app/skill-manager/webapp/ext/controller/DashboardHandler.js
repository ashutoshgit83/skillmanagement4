sap.ui.define([
  "sap/m/MessageToast"
], (MessageToast) => {
  "use strict";

  return {
    onOpenDashboard: () => {
      const baseUrl = window.location.origin;
      window.open(`${baseUrl}/dashboard.html`, "_blank");
      MessageToast.show("Opening Skills Dashboard...");
    }
  };
});
