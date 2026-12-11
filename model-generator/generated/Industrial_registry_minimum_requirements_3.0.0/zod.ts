// AUTO-GENERATED from v3.0.0/Industrial_registry_minimum_requirements_3.0.0.json — do not edit by hand.
import { z } from 'zod';

export const batteryPassportSchema = z.object({
  "dppSchemaVersion": z.string().optional(),
  "facilityId": z.string().url().optional(),
  "economicOperatorId": z.string().url().optional(),
  "selfDischargingRateSet": z.object({
    "recordedTime": z.coerce.date(),
    "selfDischargingRate": z.array(z.object({
      "value": z.number(),
      "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"]),
    }).strict()).min(1).max(100),
  }).optional(),
  "powerLimit": z.array(z.object({
    "valueRange": z.object({
      "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius"]),
      "upperBound": z.number(),
      "lowerBound": z.number(),
      "observedCharacteristic": z.string().url(),
    }).strict().optional(),
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"]),
  }).strict()).max(20).refine((a) => new Set(a.map((x) => JSON.stringify(x))).size === a.length, { message: 'Items must be unique' }),
  "ohmicResistance": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm"]),
  }).strict().optional(),
  "remainingRoundTripEfficiency": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"]),
  }).strict().optional(),
  "remainingPowerCapability": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"]),
  }).strict().optional(),
  "remainingCapacity": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour"]),
  }).strict().optional(),
  "expectedLifetimeYears": z.number().int().min(1).optional(),
  "expectedLifetimeCyclesRest": z.number().int().min(1).optional(),
  "internalResistanceIncrease": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"]),
  }).strict().optional(),
  "internalResistance": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm"]),
  }).strict().optional(),
  "powerFade": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"]),
  }).strict().optional(),
  "powerCapability": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"]),
  }).strict().optional(),
  "capacityFade": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"]),
  }).strict().optional(),
  "ratedCapacity": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour"]),
  }).strict().optional(),
  "cycleLifeChargeCRate": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour"]),
  }).strict().optional(),
  "roundTripEfficiencyAtHalfCycleLife": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"]),
  }).strict().optional(),
  "initialRoundTripEnergyEfficiency": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"]),
  }).strict().optional(),
  "cycleLifeReferenceTest": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }).optional(),
  "expectedLifetimeCycles": z.number().int().min(1).optional(),
  "stateOfChargeHistogram": z.array(z.object({
    "binRangeUnit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"]),
    "binValueUnit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"]),
    "bin": z.array(z.object({
      "lowerBound": z.number(),
      "upperBound": z.number(),
      "binValue": z.number().min(0),
    }).strict()).min(1).max(20),
  })).min(1).max(20).optional(),
  "environmentalConditionHistogramSet": z.object({
    "environmentalConditionHistogram": z.array(z.object({
      "binRangeUnit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"]),
      "binValueUnit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"]),
      "bin": z.array(z.object({
        "lowerBound": z.number(),
        "upperBound": z.number(),
        "binValue": z.number().min(0),
      }).strict()).min(1).max(20),
      "observedCharacteristic": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/observed-characteristic#Temperature", "https://repository.product-passport.ec.europa.eu/core/vocabs/observed-characteristic#temperature"]),
    }).strict()).min(1).max(20),
  }).optional(),
  "negativeEvents": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }).optional(),
  "numberOfDischargingCycles": z.array(z.number().int().min(0)).max(100).optional(),
  "numberOfChargingCycles": z.array(z.number().int().min(0)).max(100).optional(),
  "batteryStatus": z.enum(["https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-status#original", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-status#remanufactured", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-status#repurposed", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-status#reused", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-status#waste"]),
  "roundTripEnergyEfficiencyFade": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"]),
  }).strict().optional(),
  "roundTripEnergyEfficiency": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"]),
  }).strict().optional(),
  "complianceTestReportResults": z.object({
    "language": z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/).optional(),
    "resourceTitle": z.string().optional(),
    "url": z.string().url(),
    "contentType": z.string(),
  }).strict(),
  "safetyMeasures": z.object({
    "language": z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/).optional(),
    "resourceTitle": z.string().optional(),
    "url": z.string().url(),
    "contentType": z.string(),
  }).strict(),
  "dismantlingInformation": z.object({
    "language": z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/).optional(),
    "resourceTitle": z.string().optional(),
    "url": z.string().url(),
    "contentType": z.string(),
  }).strict(),
  "sparePartReplacementDetails": z.object({
    "language": z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/).optional(),
    "resourceTitle": z.string().optional(),
    "url": z.string().url(),
    "contentType": z.string(),
  }).strict(),
  "detailedComposition": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
  "wasteBatteryPreventionManagementInfo": z.object({
    "batterySubstancesImpact": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
    "batteryLabelSymbolMeaning": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
    "wasteBatterySafetyInstructions": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
    "wasteBatteryTreatmentFacilities": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
    "preparationForRepurposingFacilities": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
    "preparationForReuseFacilities": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
    "takeBackCollectionPoints": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
    "separateCollectionPoints": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
    "endUserRoleInSeparateCollection": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
    "endUserRoleInWastePrevention": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
  }).strict(),
  "euDeclarationOfConformity": z.object({
    "language": z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/).optional(),
    "resourceTitle": z.string().optional(),
    "url": z.string().url(),
    "contentType": z.string(),
  }).strict(),
  "chemicalSymbol": z.array(z.enum(["https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemical-symbol#cadmiumSymbol", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemical-symbol#leadSymbol", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemical-symbol#noneSymbol"])).max(50).refine((a) => new Set(a.map((x) => JSON.stringify(x))).size === a.length, { message: 'Items must be unique' }).optional(),
  "separateCollectionSymbol": z.literal(true),
  "cycleLifeDischargeCRate": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour"]),
  }).strict().optional(),
  "internalPackResistance": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm"]),
  }).strict(),
  "internalCellResistance": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm"]),
  }).strict(),
  "commercialWarrantyPeriod": z.number().int().min(0).optional(),
  "notInUseTemperatureRange": z.object({
    "notInUseTemperatureRangeTest": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
    "valueRange": z.object({
      "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius"]),
      "upperBound": z.number(),
      "lowerBound": z.number(),
      "observedCharacteristic": z.string().url(),
    }).strict(),
  }).strict(),
  "originalPowerCapability": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"]),
  }).strict(),
  "maximumVoltage": z.object({
    "valueRange": z.object({
      "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius"]),
      "upperBound": z.number(),
      "lowerBound": z.number(),
      "observedCharacteristic": z.string().url(),
    }).strict(),
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"]),
  }).strict(),
  "nominalVoltage": z.object({
    "valueRange": z.object({
      "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius"]),
      "upperBound": z.number(),
      "lowerBound": z.number(),
      "observedCharacteristic": z.string().url(),
    }).strict(),
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"]),
  }).strict(),
  "minimalVoltage": z.object({
    "valueRange": z.object({
      "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius"]),
      "upperBound": z.number(),
      "lowerBound": z.number(),
      "observedCharacteristic": z.string().url(),
    }).strict(),
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"]),
  }).strict(),
  "renewableContentShare": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"]),
  }).strict(),
  "criticalRawMaterials": z.array(z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#antimony", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#arsenic", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#bauxiteAluminaAluminium", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#baryte", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#beryllium", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#bismuth", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#boron", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#cobalt", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#cokingCoal", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#copper", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#feldspar", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#fluorspar", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#gallium", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#germanium", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#graphite", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#hafnium", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#heavyRareEarthElements", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#helium", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#lightRareEarthElements", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#lithium", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#magnesium", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#manganese", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#nickelBatteryGrade", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#niobium", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#none", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#phosphateRock", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#phosphorus", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#platinumGroupMetals", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#scandium", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#siliconMetal", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#strontium", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#tantalum", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#titaniumMetal", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#tungsten", "https://repository.product-passport.ec.europa.eu/core/vocabs/critical-raw-material#vanadium"])).max(100).refine((a) => new Set(a.map((x) => JSON.stringify(x))).size === a.length, { message: 'Items must be unique' }),
  "extinguishingAgent": z.record(z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/), z.any()).refine((r) => Object.keys(r).length >= 1, { message: 'At least 1 entry required' }),
  "hazardousSubstances": z.array(z.string()).max(100).refine((a) => new Set(a.map((x) => JSON.stringify(x))).size === a.length, { message: 'Items must be unique' }),
  "batteryChemistry": z.array(z.enum(["https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemistry#leadAcid", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemistry#lithiumIonLCO", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemistry#lithiumIonLFP", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemistry#lithiumIonLMO", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemistry#lithiumIonNCA", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemistry#lithiumIonNMC", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemistry#lithiumMetal", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemistry#nickelCadmium", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemistry#nickelMetalHydride", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-chemistry#sodiumIon"])).max(10).refine((a) => new Set(a.map((x) => JSON.stringify(x))).size === a.length, { message: 'Items must be unique' }),
  "batteryCapacity": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour"]),
  }).strict(),
  "batteryWeight": z.object({
    "value": z.number(),
    "unit": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram"]),
  }).strict(),
  "manufacturingDate": z.string().min(1).regex(/^\d{4}-\d{2}$/),
  "manufacturingPlace": z.object({
    "manufacturingCountry": z.string().min(1).regex(/^[A-Z]{3}$/),
    "manufacturingRegion": z.string().min(1).optional(),
    "manufacturingCity": z.string().min(1).optional(),
  }).strict().superRefine((o, ctx) => {
    const v = o as Record<string, unknown>;
    if (![["manufacturingCity"],["manufacturingRegion"]].some((g) => g.every((k) => v[k] !== undefined))) {
      ctx.addIssue({ code: 'custom', message: "At least one of: manufacturingCity | manufacturingRegion" });
    }
  }),
  "batteryIdentification": z.object({
    "otherIdentificationElement": z.string().min(1).optional(),
    "productNumber": z.string().min(1).optional(),
    "serialNumber": z.string().min(1).optional(),
    "batchNumber": z.string().min(1).optional(),
    "modelIdentifier": z.string().min(1).optional(),
  }).strict().superRefine((o, ctx) => {
    const v = o as Record<string, unknown>;
    if (![["modelIdentifier","batchNumber"],["serialNumber"],["productNumber"],["otherIdentificationElement"]].some((g) => g.every((k) => v[k] !== undefined))) {
      ctx.addIssue({ code: 'custom', message: "At least one of: modelIdentifier + batchNumber | serialNumber | productNumber | otherIdentificationElement" });
    }
    for (const [k, deps] of Object.entries({"modelIdentifier":["batchNumber"],"batchNumber":["modelIdentifier"]} as Record<string, string[]>)) {
      if (v[k] === undefined) continue;
      for (const d of deps) if (v[d] === undefined) ctx.addIssue({ code: 'custom', path: [d], message: `${d} is required when ${k} is present` });
    }
  }),
  "batteryCategory": z.enum(["https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-category#electricVehicleBattery", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-category#industrialBattery", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-category#lightMeansOfTransportBattery"]),
  "manufacturerContactDetails": z.object({
    "manufacturerWebsite": z.string().url().min(1).optional(),
    "manufacturerEmail": z.string().url().min(1).optional(),
  }).strict().superRefine((o, ctx) => {
    const v = o as Record<string, unknown>;
    if (![["manufacturerWebsite"],["manufacturerEmail"]].some((g) => g.every((k) => v[k] !== undefined))) {
      ctx.addIssue({ code: 'custom', message: "At least one of: manufacturerWebsite | manufacturerEmail" });
    }
  }).optional(),
  "lastUpdate": z.coerce.date(),
  "digitalProductPassportId": z.string(),
  "uniqueProductIdentifier": z.string(),
  "granularity": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/granularity-level#item"]),
  "dppStatus": z.enum(["https://repository.product-passport.ec.europa.eu/core/vocabs/instance-status#active", "https://repository.product-passport.ec.europa.eu/core/vocabs/instance-status#archived", "https://repository.product-passport.ec.europa.eu/core/vocabs/instance-status#inactive", "https://repository.product-passport.ec.europa.eu/core/vocabs/instance-status#invalid", "https://repository.product-passport.ec.europa.eu/core/vocabs/instance-status#marked-for-deletion"]),
  "contentSpecificationIds": z.array(z.string().regex(/^https:\/\/repository\.product-passport\.ec\.europa\.eu\/(core|product\/[a-z0-9-]+(\/subgroup\/[a-z0-9-]+)?)\/\d+\.\d+\.\d+$/)).min(1).max(20).refine((a) => new Set(a.map((x) => JSON.stringify(x))).size === a.length, { message: 'Items must be unique' }),
  "registrantIdentity": z.string().min(1),
  "manufacturerPostalAddress": z.string(),
  "manufacturerIdentification": z.object({
    "manufacturerName": z.string().min(1).optional(),
    "manufacturerTradeName": z.string().min(1).optional(),
    "manufacturerTrademark": z.string().min(1).optional(),
  }).strict().superRefine((o, ctx) => {
    const v = o as Record<string, unknown>;
    if (![["manufacturerName"],["manufacturerTradeName"],["manufacturerTrademark"]].some((g) => g.every((k) => v[k] !== undefined))) {
      ctx.addIssue({ code: 'custom', message: "At least one of: manufacturerName | manufacturerTradeName | manufacturerTrademark" });
    }
  }),
}).passthrough();

export type BatteryPassport = z.infer<typeof batteryPassportSchema>;
