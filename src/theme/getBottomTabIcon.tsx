import { AddAssessmentIcon } from "@src/assets/icons/tabsIcons/AddAssessmentIcon";
import { AssessmentsIcon } from "@src/assets/icons/tabsIcons/AssessmentsIcon";
import { DashboardIcon } from "@src/assets/icons/tabsIcons/DashboardIcon";
import { PurchaseIcon } from "@src/assets/icons/tabsIcons/PurchaseIcon";
import { SettingIcon } from "@src/assets/icons/tabsIcons/SettingIcon";

export const getBottomTabIcon = (tab: string, routeName: string) => {
  switch (tab) {
    case "DashboardStack": {
      return <DashboardIcon opacity={routeName === "Dashboard" ? 1 : 0.5} />;
    }
    case "PurchaseStack": {
      return <PurchaseIcon opacity={routeName === "PurchaseStack" ? 1 : 0.5} />;
    }
    case "AddAssessmentStack": {
      return (
        <AddAssessmentIcon
          opacity={routeName === "AddAssessmentStack" ? 1 : 0.5}
        />
      );
    }
    case "AssessmentsStack": {
      return (
        <AssessmentsIcon opacity={routeName === "AssessmentsStack" ? 1 : 0.5} />
      );
    }
    case "SettingStack": {
      return <SettingIcon opacity={routeName === "SettingStack" ? 1 : 0.5} />;
    }
    default:
      break;
  }
};
