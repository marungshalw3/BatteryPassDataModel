// AUTO-GENERATED from v3.0.0/Industrial_registry_minimum_requirements_3.0.0.json — do not edit by hand.
import { Schema, model, type InferSchemaType } from 'mongoose';

export const batteryPassportSchema = new Schema({
  "dppSchemaVersion": { type: String },
  "facilityId": { type: String },
  "economicOperatorId": { type: String },
  "selfDischargingRateSet": {
    "recordedTime": { type: Date, required: true },
    "selfDischargingRate": { type: [{
      "value": { type: Number, required: true },
      "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"] },
    }], required: true },
  },
  "powerLimit": { type: [{
    "valueRange": {
      "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius"] },
      "upperBound": { type: Number, required: true },
      "lowerBound": { type: Number, required: true },
      "observedCharacteristic": { type: String, required: true },
    },
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"] },
  }], required: true },
  "ohmicResistance": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm"] },
  },
  "remainingRoundTripEfficiency": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"] },
  },
  "remainingPowerCapability": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"] },
  },
  "remainingCapacity": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour"] },
  },
  "expectedLifetimeYears": { type: Number, min: 1 },
  "expectedLifetimeCyclesRest": { type: Number, min: 1 },
  "internalResistanceIncrease": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"] },
  },
  "internalResistance": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm"] },
  },
  "powerFade": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"] },
  },
  "powerCapability": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"] },
  },
  "capacityFade": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"] },
  },
  "ratedCapacity": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour"] },
  },
  "cycleLifeChargeCRate": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour"] },
  },
  "roundTripEfficiencyAtHalfCycleLife": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"] },
  },
  "initialRoundTripEnergyEfficiency": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"] },
  },
  "cycleLifeReferenceTest": { type: Schema.Types.Mixed },
  "expectedLifetimeCycles": { type: Number, min: 1 },
  "stateOfChargeHistogram": [{
    "binRangeUnit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"] },
    "binValueUnit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"] },
    "bin": { type: [{
      "lowerBound": { type: Number, required: true },
      "upperBound": { type: Number, required: true },
      "binValue": { type: Number, required: true, min: 0 },
    }], required: true },
  }],
  "environmentalConditionHistogramSet": {
    "environmentalConditionHistogram": { type: [{
      "binRangeUnit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"] },
      "binValueUnit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"] },
      "bin": { type: [{
        "lowerBound": { type: Number, required: true },
        "upperBound": { type: Number, required: true },
        "binValue": { type: Number, required: true, min: 0 },
      }], required: true },
      "observedCharacteristic": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/observed-characteristic#Temperature", "https://repository.product-passport.ec.europa.eu/core/vocabs/observed-characteristic#temperature"] },
    }], required: true },
  },
  "negativeEvents": { type: Schema.Types.Mixed },
  "numberOfDischargingCycles": [Number],
  "numberOfChargingCycles": [Number],
  "batteryStatus": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-status#original", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-status#remanufactured", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-status#repurposed", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-status#reused", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-status#waste"] },
  "roundTripEnergyEfficiencyFade": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"] },
  },
  "roundTripEnergyEfficiency": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"] },
  },
  "complianceTestReportResults": {
    "language": { type: String, match: /^[A-Za-z]{2}-[A-Za-z]{2}$/ },
    "resourceTitle": { type: String },
    "url": { type: String, required: true },
    "contentType": { type: String, required: true },
  },
  "safetyMeasures": {
    "language": { type: String, match: /^[A-Za-z]{2}-[A-Za-z]{2}$/ },
    "resourceTitle": { type: String },
    "url": { type: String, required: true },
    "contentType": { type: String, required: true },
  },
  "dismantlingInformation": {
    "language": { type: String, match: /^[A-Za-z]{2}-[A-Za-z]{2}$/ },
    "resourceTitle": { type: String },
    "url": { type: String, required: true },
    "contentType": { type: String, required: true },
  },
  "sparePartReplacementDetails": {
    "language": { type: String, match: /^[A-Za-z]{2}-[A-Za-z]{2}$/ },
    "resourceTitle": { type: String },
    "url": { type: String, required: true },
    "contentType": { type: String, required: true },
  },
  "detailedComposition": { type: Schema.Types.Mixed, required: true },
  "wasteBatteryPreventionManagementInfo": {
    "batterySubstancesImpact": { type: Schema.Types.Mixed, required: true },
    "batteryLabelSymbolMeaning": { type: Schema.Types.Mixed, required: true },
    "wasteBatterySafetyInstructions": { type: Schema.Types.Mixed, required: true },
    "wasteBatteryTreatmentFacilities": { type: Schema.Types.Mixed, required: true },
    "preparationForRepurposingFacilities": { type: Schema.Types.Mixed, required: true },
    "preparationForReuseFacilities": { type: Schema.Types.Mixed, required: true },
    "takeBackCollectionPoints": { type: Schema.Types.Mixed, required: true },
    "separateCollectionPoints": { type: Schema.Types.Mixed, required: true },
    "endUserRoleInSeparateCollection": { type: Schema.Types.Mixed, required: true },
    "endUserRoleInWastePrevention": { type: Schema.Types.Mixed, required: true },
  },
  "euDeclarationOfConformity": {
    "language": { type: String, match: /^[A-Za-z]{2}-[A-Za-z]{2}$/ },
    "resourceTitle": { type: String },
    "url": { type: String, required: true },
    "contentType": { type: String, required: true },
  },
  "chemicalSymbol": [String],
  "separateCollectionSymbol": { type: Boolean, required: true },
  "cycleLifeDischargeCRate": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour"] },
  },
  "internalPackResistance": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm"] },
  },
  "internalCellResistance": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm"] },
  },
  "commercialWarrantyPeriod": { type: Number, min: 0 },
  "notInUseTemperatureRange": {
    "notInUseTemperatureRangeTest": { type: Schema.Types.Mixed, required: true },
    "valueRange": {
      "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius"] },
      "upperBound": { type: Number, required: true },
      "lowerBound": { type: Number, required: true },
      "observedCharacteristic": { type: String, required: true },
    },
  },
  "originalPowerCapability": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"] },
  },
  "maximumVoltage": {
    "valueRange": {
      "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius"] },
      "upperBound": { type: Number, required: true },
      "lowerBound": { type: Number, required: true },
      "observedCharacteristic": { type: String, required: true },
    },
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"] },
  },
  "nominalVoltage": {
    "valueRange": {
      "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius"] },
      "upperBound": { type: Number, required: true },
      "lowerBound": { type: Number, required: true },
      "observedCharacteristic": { type: String, required: true },
    },
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"] },
  },
  "minimalVoltage": {
    "valueRange": {
      "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius"] },
      "upperBound": { type: Number, required: true },
      "lowerBound": { type: Number, required: true },
      "observedCharacteristic": { type: String, required: true },
    },
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#degreeCelsius", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#hour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ohm", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#reciprocalHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#volt", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#watt"] },
  },
  "renewableContentShare": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#percent"] },
  },
  "criticalRawMaterials": { type: [String], required: true },
  "extinguishingAgent": { type: Schema.Types.Mixed, required: true },
  "hazardousSubstances": { type: [String], required: true },
  "batteryChemistry": { type: [String], required: true },
  "batteryCapacity": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#ampereHour", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#milliampereHour"] },
  },
  "batteryWeight": {
    "value": { type: Number, required: true },
    "unit": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#gram", "https://repository.product-passport.ec.europa.eu/core/vocabs/measurement-unit#kilogram"] },
  },
  "manufacturingDate": { type: String, required: true, match: /^\d{4}-\d{2}$/, minlength: 1 },
  "manufacturingPlace": {
    "manufacturingCountry": { type: String, required: true, match: /^[A-Z]{3}$/, minlength: 1 },
    "manufacturingRegion": { type: String, minlength: 1 },
    "manufacturingCity": { type: String, minlength: 1 },
  },
  "batteryIdentification": {
    "otherIdentificationElement": { type: String, minlength: 1 },
    "productNumber": { type: String, minlength: 1 },
    "serialNumber": { type: String, minlength: 1 },
    "batchNumber": { type: String, minlength: 1 },
    "modelIdentifier": { type: String, minlength: 1 },
  },
  "batteryCategory": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-category#electricVehicleBattery", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-category#industrialBattery", "https://repository.product-passport.ec.europa.eu/product/batteries/vocabs/battery-category#lightMeansOfTransportBattery"] },
  "manufacturerContactDetails": {
    "manufacturerWebsite": { type: String, minlength: 1 },
    "manufacturerEmail": { type: String, minlength: 1 },
  },
  "lastUpdate": { type: Date, required: true },
  "digitalProductPassportId": { type: String, required: true },
  "uniqueProductIdentifier": { type: String, required: true },
  "granularity": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/granularity-level#item"] },
  "dppStatus": { type: String, required: true, enum: ["https://repository.product-passport.ec.europa.eu/core/vocabs/instance-status#active", "https://repository.product-passport.ec.europa.eu/core/vocabs/instance-status#archived", "https://repository.product-passport.ec.europa.eu/core/vocabs/instance-status#inactive", "https://repository.product-passport.ec.europa.eu/core/vocabs/instance-status#invalid", "https://repository.product-passport.ec.europa.eu/core/vocabs/instance-status#marked-for-deletion"] },
  "contentSpecificationIds": { type: [String], required: true },
  "registrantIdentity": { type: String, required: true, minlength: 1 },
  "manufacturerPostalAddress": { type: String, required: true },
  "manufacturerIdentification": {
    "manufacturerName": { type: String, minlength: 1 },
    "manufacturerTradeName": { type: String, minlength: 1 },
    "manufacturerTrademark": { type: String, minlength: 1 },
  },
}, { timestamps: true, strict: false });

export type BatteryPassportDoc = InferSchemaType<typeof batteryPassportSchema>;
export const BatteryPassport = model('BatteryPassport', batteryPassportSchema);
