import { colors } from "@src/theme/colors/colors";
import { ColorValue } from "react-native";

interface IPopover {
  bgCircle: ColorValue;
  header: string;
  body: string;
}
export interface IMatrixInfo {
  popovers: IPopover[];
  indicatorLabels?: string[];
  header: string;
  body: string;
}
const popoverLikeHoodList: IPopover[] = [
  {
    bgCircle: colors.decorative.yellow,
    header: "Low",
    body: "Unusually low likelihood of fire as a result of negligible potential sources of ignition.",
  },
  {
    bgCircle: colors.primary.orange,
    header: "Medium",
    body: "Normal fire hazards (e.g. potential ignition sources) for this type of occupancy, with fire hazards generally subject to appropriate controls (other than minor shortcomings).",
  },
  {
    bgCircle: colors.decorative.red,
    header: "Hight",
    body: "Lack of adequate controls applied to one or more significant fire hazards, such as to result in significant increase in likelihood of fire.",
  },
];
const popoverPotentialList: IPopover[] = [
  {
    bgCircle: colors.decorative.yellow,
    header: "Slight Harm",
    body: "Outbreak of fire unlikely to result in serious injury or death of any occupant (other than an occupant sleeping in a room in which a fire occurs).",
  },
  {
    bgCircle: colors.primary.orange,
    header: "Moderate Harm",
    body: "Outbreak of fire could foreseeably result in injury (including serious injury) of one or more occupants but is unlikely to result in multiple fatalities.",
  },
  {
    bgCircle: colors.decorative.red,
    header: "Extreme Harm",
    body: "Significant potential for serious injury or death of one or more occupants.",
  },
];

export const popoverRiskList: IPopover[] = [
  {
    bgCircle: colors.light.lightGray,
    header: "Trivial",
    body: "Record findings and review in 12 months.",
  },
  {
    bgCircle: colors.decorative.green,
    header: "Tolerable",
    body: "No major additional controls required. However, there may be a need for improvements that involve minor or limited costs.",
  },
  {
    bgCircle: colors.decorative.yellow,
    header: "Slight Harm",
    body: "Outbreak of fire unlikely to result in serious injury or death of any occupant (other than an occupant sleeping in a room in which a fire occurs).",
  },
  {
    bgCircle: colors.primary.orange,
    header: "Moderate Harm",
    body: "Outbreak of fire could foreseeability result in injury (including serious injury) of one or more occupants but is unlikely to result in multiple fatalities.",
  },
  {
    bgCircle: colors.decorative.red,
    header: "Extreme Harm",
    body: "Significant potential for serious injury or death of one or more occupants.",
  },
];

const indicatorPotentialList: string[] = [
  "SLIGHT\nHARM",
  "MODERATE\nHARM",
  "EXTREME\nHARM",
];
export const matrixFireRiskAssessmentList: IMatrixInfo[] = [
  {
    popovers: popoverLikeHoodList,
    header: "LIKELIHOOD OF FIRE",
    body: "Taking into account the fire prevention measures observed at the time of this risk assessment, it is considered that the hazard from fire (likelihood of fire) at these premises is:",
  },
  {
    popovers: popoverPotentialList,
    indicatorLabels: indicatorPotentialList,
    header: "POTENTIAL CONSEQUENCES OF FIRE",
    body: "Taking into account the nature of the premises and the occupants, as well as the fire protection and procedural arrangements observed at the time of this fire risk assessment, it is considered that the consequences for life safety in the event of fire would be:",
  },
];
