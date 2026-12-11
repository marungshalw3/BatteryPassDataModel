// AUTO-GENERATED from v3.0.0/Industrial_stationary_specific_requirements_3.0.0.json — do not edit by hand.
// 69 of 208 fields carry x-AccessRights.

/** Every role named by an access-rights annotation in the source schema. */
export type BatteryPassportRole = "ELV_treatment_operators" | "authorities" | "battery_waste_and_treatment_operators" | "commission" | "economic_operator" | "notified_bodies" | "public" | "purchaser" | "recycler" | "remanufacturer" | "repairer" | "repurposer" | "third_party_acting_on_behalf_of_purchaser" | "treatment_facilities_of_waste_electrical_and_electronic_equipment" | "vocational_training_facilities";

export interface AccessRights {
  read: BatteryPassportRole[];
  write: BatteryPassportRole[];
}

/**
 * Field path (as it appears in the generated Zod / Mongoose model) → the roles
 * allowed to read and write it. `[]` in a path marks an array hop.
 */
export const batteryPassportAccessRights: Record<string, AccessRights> = {
  "dppSchemaVersion": { read: ["public"], write: ["economic_operator"] },
  "facilityId": { read: ["notified_bodies", "authorities", "commission"], write: ["economic_operator"] },
  "economicOperatorId": { read: ["notified_bodies", "authorities", "commission"], write: ["economic_operator"] },
  "selfDischargingRateSet": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "powerLimit": { read: ["public"], write: ["economic_operator"] },
  "ohmicResistance": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "remainingRoundTripEfficiency": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "remainingPowerCapability": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "remainingCapacity": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "expectedLifetimeYears": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "expectedLifetimeCyclesRest": { read: ["public"], write: ["economic_operator"] },
  "internalResistanceIncrease": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "internalResistance": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "powerFade": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "powerCapability": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "capacityFade": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "ratedCapacity": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "cycleLifeChargeCRate": { read: ["public"], write: ["economic_operator"] },
  "roundTripEfficiencyAtHalfCycleLife": { read: ["public"], write: ["economic_operator"] },
  "initialRoundTripEnergyEfficiency": { read: ["public"], write: ["economic_operator"] },
  "cycleLifeReferenceTest": { read: ["public"], write: ["economic_operator"] },
  "expectedLifetimeCycles": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "stateOfChargeHistogram": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "environmentalConditionHistogramSet": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "negativeEvents": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "numberOfDischargingCycles": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "numberOfChargingCycles": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "batteryStatus": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "roundTripEnergyEfficiencyFade": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "roundTripEnergyEfficiency": { read: ["purchaser", "third_party_acting_on_behalf_of_purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "complianceTestReportResults": { read: ["notified_bodies", "authorities", "commission"], write: ["economic_operator"] },
  "safetyMeasures": { read: ["repairer", "remanufacturer", "repurposer", "recycler", "battery_waste_and_treatment_operators", "vocational_training_facilities", "purchaser", "ELV_treatment_operators", "treatment_facilities_of_waste_electrical_and_electronic_equipment", "authorities", "commission"], write: ["economic_operator"] },
  "dismantlingInformation": { read: ["repairer", "remanufacturer", "repurposer", "recycler", "battery_waste_and_treatment_operators", "vocational_training_facilities", "authorities", "commission"], write: ["economic_operator"] },
  "sparePartReplacementDetails": { read: ["repairer", "remanufacturer", "repurposer", "purchaser", "authorities", "commission"], write: ["economic_operator"] },
  "detailedComposition": { read: ["repairer", "remanufacturer", "repurposer", "recycler", "battery_waste_and_treatment_operators", "vocational_training_facilities", "authorities", "commission"], write: ["economic_operator"] },
  "wasteBatteryPreventionManagementInfo": { read: ["public"], write: ["economic_operator"] },
  "euDeclarationOfConformity": { read: ["public"], write: ["economic_operator"] },
  "chemicalSymbol": { read: ["public"], write: ["economic_operator"] },
  "separateCollectionSymbol": { read: ["public"], write: ["economic_operator"] },
  "cycleLifeDischargeCRate": { read: ["public"], write: ["economic_operator"] },
  "internalPackResistance": { read: ["public"], write: ["economic_operator"] },
  "internalCellResistance": { read: ["public"], write: ["economic_operator"] },
  "commercialWarrantyPeriod": { read: ["public"], write: ["economic_operator"] },
  "notInUseTemperatureRange": { read: ["public"], write: ["economic_operator"] },
  "originalPowerCapability": { read: ["public"], write: ["economic_operator"] },
  "maximumVoltage": { read: ["public"], write: ["economic_operator"] },
  "nominalVoltage": { read: ["public"], write: ["economic_operator"] },
  "minimalVoltage": { read: ["public"], write: ["economic_operator"] },
  "renewableContentShare": { read: ["public"], write: ["economic_operator"] },
  "criticalRawMaterials": { read: ["public"], write: ["economic_operator"] },
  "extinguishingAgent": { read: ["public"], write: ["economic_operator"] },
  "hazardousSubstances": { read: ["public"], write: ["economic_operator"] },
  "batteryChemistry": { read: ["public"], write: ["economic_operator"] },
  "batteryCapacity": { read: ["public"], write: ["economic_operator"] },
  "batteryWeight": { read: ["public"], write: ["economic_operator"] },
  "manufacturingDate": { read: ["public"], write: ["economic_operator"] },
  "manufacturingPlace": { read: ["public"], write: ["economic_operator"] },
  "batteryIdentification": { read: ["public"], write: ["economic_operator"] },
  "batteryCategory": { read: ["public"], write: ["economic_operator"] },
  "manufacturerContactDetails": { read: ["public"], write: ["economic_operator"] },
  "lastUpdate": { read: ["public"], write: ["economic_operator"] },
  "digitalProductPassportId": { read: ["public"], write: ["economic_operator"] },
  "uniqueProductIdentifier": { read: ["public"], write: ["economic_operator"] },
  "granularity": { read: ["public"], write: ["economic_operator"] },
  "dppStatus": { read: ["public"], write: ["economic_operator"] },
  "contentSpecificationIds": { read: ["public"], write: ["economic_operator"] },
  "registrantIdentity": { read: ["public"], write: ["economic_operator"] },
  "manufacturerPostalAddress": { read: ["public"], write: ["economic_operator"] },
  "manufacturerIdentification": { read: ["public"], write: ["economic_operator"] },
};

/** Paths present in the model that the source schema leaves unannotated. */
export const batteryPassportUnannotatedPaths: readonly string[] = [
  "selfDischargingRateSet.recordedTime",
  "selfDischargingRateSet.selfDischargingRate",
  "selfDischargingRateSet.selfDischargingRate[].value",
  "selfDischargingRateSet.selfDischargingRate[].unit",
  "powerLimit[].valueRange",
  "powerLimit[].valueRange.unit",
  "powerLimit[].valueRange.upperBound",
  "powerLimit[].valueRange.lowerBound",
  "powerLimit[].valueRange.observedCharacteristic",
  "powerLimit[].value",
  "powerLimit[].unit",
  "ohmicResistance.value",
  "ohmicResistance.unit",
  "remainingRoundTripEfficiency.value",
  "remainingRoundTripEfficiency.unit",
  "remainingPowerCapability.value",
  "remainingPowerCapability.unit",
  "remainingCapacity.value",
  "remainingCapacity.unit",
  "internalResistanceIncrease.value",
  "internalResistanceIncrease.unit",
  "internalResistance.value",
  "internalResistance.unit",
  "powerFade.value",
  "powerFade.unit",
  "powerCapability.value",
  "powerCapability.unit",
  "capacityFade.value",
  "capacityFade.unit",
  "ratedCapacity.value",
  "ratedCapacity.unit",
  "cycleLifeChargeCRate.value",
  "cycleLifeChargeCRate.unit",
  "roundTripEfficiencyAtHalfCycleLife.value",
  "roundTripEfficiencyAtHalfCycleLife.unit",
  "initialRoundTripEnergyEfficiency.value",
  "initialRoundTripEnergyEfficiency.unit",
  "stateOfChargeHistogram[].binRangeUnit",
  "stateOfChargeHistogram[].binValueUnit",
  "stateOfChargeHistogram[].bin",
  "stateOfChargeHistogram[].bin[].lowerBound",
  "stateOfChargeHistogram[].bin[].upperBound",
  "stateOfChargeHistogram[].bin[].binValue",
  "environmentalConditionHistogramSet.environmentalConditionHistogram",
  "environmentalConditionHistogramSet.environmentalConditionHistogram[].binRangeUnit",
  "environmentalConditionHistogramSet.environmentalConditionHistogram[].binValueUnit",
  "environmentalConditionHistogramSet.environmentalConditionHistogram[].bin",
  "environmentalConditionHistogramSet.environmentalConditionHistogram[].bin[].lowerBound",
  "environmentalConditionHistogramSet.environmentalConditionHistogram[].bin[].upperBound",
  "environmentalConditionHistogramSet.environmentalConditionHistogram[].bin[].binValue",
  "environmentalConditionHistogramSet.environmentalConditionHistogram[].observedCharacteristic",
  "roundTripEnergyEfficiencyFade.value",
  "roundTripEnergyEfficiencyFade.unit",
  "roundTripEnergyEfficiency.value",
  "roundTripEnergyEfficiency.unit",
  "complianceTestReportResults.language",
  "complianceTestReportResults.resourceTitle",
  "complianceTestReportResults.url",
  "complianceTestReportResults.contentType",
  "safetyMeasures.language",
  "safetyMeasures.resourceTitle",
  "safetyMeasures.url",
  "safetyMeasures.contentType",
  "dismantlingInformation.language",
  "dismantlingInformation.resourceTitle",
  "dismantlingInformation.url",
  "dismantlingInformation.contentType",
  "sparePartReplacementDetails.language",
  "sparePartReplacementDetails.resourceTitle",
  "sparePartReplacementDetails.url",
  "sparePartReplacementDetails.contentType",
  "wasteBatteryPreventionManagementInfo.batterySubstancesImpact",
  "wasteBatteryPreventionManagementInfo.batteryLabelSymbolMeaning",
  "wasteBatteryPreventionManagementInfo.wasteBatterySafetyInstructions",
  "wasteBatteryPreventionManagementInfo.wasteBatteryTreatmentFacilities",
  "wasteBatteryPreventionManagementInfo.preparationForRepurposingFacilities",
  "wasteBatteryPreventionManagementInfo.preparationForReuseFacilities",
  "wasteBatteryPreventionManagementInfo.takeBackCollectionPoints",
  "wasteBatteryPreventionManagementInfo.separateCollectionPoints",
  "wasteBatteryPreventionManagementInfo.endUserRoleInSeparateCollection",
  "wasteBatteryPreventionManagementInfo.endUserRoleInWastePrevention",
  "euDeclarationOfConformity.language",
  "euDeclarationOfConformity.resourceTitle",
  "euDeclarationOfConformity.url",
  "euDeclarationOfConformity.contentType",
  "cycleLifeDischargeCRate.value",
  "cycleLifeDischargeCRate.unit",
  "internalPackResistance.value",
  "internalPackResistance.unit",
  "internalCellResistance.value",
  "internalCellResistance.unit",
  "notInUseTemperatureRange.notInUseTemperatureRangeTest",
  "notInUseTemperatureRange.valueRange",
  "notInUseTemperatureRange.valueRange.unit",
  "notInUseTemperatureRange.valueRange.upperBound",
  "notInUseTemperatureRange.valueRange.lowerBound",
  "notInUseTemperatureRange.valueRange.observedCharacteristic",
  "originalPowerCapability.value",
  "originalPowerCapability.unit",
  "maximumVoltage.valueRange",
  "maximumVoltage.valueRange.unit",
  "maximumVoltage.valueRange.upperBound",
  "maximumVoltage.valueRange.lowerBound",
  "maximumVoltage.valueRange.observedCharacteristic",
  "maximumVoltage.value",
  "maximumVoltage.unit",
  "nominalVoltage.valueRange",
  "nominalVoltage.valueRange.unit",
  "nominalVoltage.valueRange.upperBound",
  "nominalVoltage.valueRange.lowerBound",
  "nominalVoltage.valueRange.observedCharacteristic",
  "nominalVoltage.value",
  "nominalVoltage.unit",
  "minimalVoltage.valueRange",
  "minimalVoltage.valueRange.unit",
  "minimalVoltage.valueRange.upperBound",
  "minimalVoltage.valueRange.lowerBound",
  "minimalVoltage.valueRange.observedCharacteristic",
  "minimalVoltage.value",
  "minimalVoltage.unit",
  "renewableContentShare.value",
  "renewableContentShare.unit",
  "batteryCapacity.value",
  "batteryCapacity.unit",
  "batteryWeight.value",
  "batteryWeight.unit",
  "manufacturingPlace.manufacturingCountry",
  "manufacturingPlace.manufacturingRegion",
  "manufacturingPlace.manufacturingCity",
  "batteryIdentification.otherIdentificationElement",
  "batteryIdentification.productNumber",
  "batteryIdentification.serialNumber",
  "batteryIdentification.batchNumber",
  "batteryIdentification.modelIdentifier",
  "manufacturerContactDetails.manufacturerWebsite",
  "manufacturerContactDetails.manufacturerEmail",
  "manufacturerIdentification.manufacturerName",
  "manufacturerIdentification.manufacturerTradeName",
  "manufacturerIdentification.manufacturerTrademark",
];

/** Strip the array markers a runtime path picks up, e.g. `a.0.b` → `a[].b`. */
export function normalizePath(path: string): string {
  return path.replace(/\.(\d+)(?=\.|$)/g, '[]');
}

/**
 * Rights that apply to `path`, inheriting from the nearest annotated ancestor
 * when the field itself is unannotated.
 */
export function rightsFor(path: string): AccessRights | undefined {
  let p = normalizePath(path);
  while (p) {
    const hit = batteryPassportAccessRights[p];
    if (hit) return hit;
    const cut = Math.max(p.lastIndexOf('.'), p.endsWith('[]') ? p.length - 2 : -1);
    if (cut <= 0) return undefined;
    p = p.slice(0, cut);
  }
  return undefined;
}

const allows = (allowed: readonly string[], roles: readonly string[]): boolean =>
  allowed.includes('public') || allowed.some((r) => roles.includes(r));

/** Unannotated paths are closed by default — only `public` data is open. */
export function canRead(path: string, roles: readonly string[]): boolean {
  const r = rightsFor(path);
  return r ? allows(r.read, roles) : false;
}

export function canWrite(path: string, roles: readonly string[]): boolean {
  const r = rightsFor(path);
  return r ? allows(r.write, roles) : false;
}

/**
 * Deep-copy `doc`, dropping every field these roles may not read. Objects that
 * end up empty are dropped too, so a fully redacted branch disappears rather
 * than leaving a hollow shell behind.
 */
export function redactForRoles<T>(doc: T, roles: readonly string[]): Partial<T> {
  const prune = (value: unknown, path: string): unknown => {
    if (Array.isArray(value)) {
      const items = value.map((v) => prune(v, `${path}[]`)).filter((v) => v !== undefined);
      return items.length ? items : undefined;
    }
    if (value && typeof value === 'object' && !(value instanceof Date)) {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
        const child = path ? `${path}.${k}` : k;
        if (batteryPassportAccessRights[child] && !canRead(child, roles)) continue;
        const kept = prune(v, child);
        if (kept !== undefined) out[k] = kept;
      }
      return Object.keys(out).length ? out : undefined;
    }
    return path && !canRead(path, roles) ? undefined : value;
  };
  return (prune(doc, '') ?? {}) as Partial<T>;
}
