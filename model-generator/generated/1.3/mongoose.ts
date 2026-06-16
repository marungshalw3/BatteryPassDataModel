// AUTO-GENERATED from BatteryPass/composed-schema1.3.json — do not edit by hand.
import { Schema, model, type InferSchemaType } from 'mongoose';

export const batteryPassportSchema = new Schema({
  /** The battery passport must contain carbon footprint per functional unit of the battery as declared in the battery carbon footprint declaration in accordance with */
  "CarbonFootprint": {
    /** The carbon footprint of the battery, calculated as kg of carbon dioxide equivalent per one kWh of the total energy provided by the battery over its expected ser */
    "batteryCarbonFootprint": { type: Number, required: true },
    /** The carbon footprint of the battery as share of total Battery Carbon Footprint, differentiated per life cycle stages raw material extraction, battery production */
    "carbonFootprintPerLifecycleStage": [{
      /** The description of the life cycle stage  */
      "lifecycleStage": { type: String, required: true, enum: ["RawMaterialExtraction", "MainProduction", "Distribution", "Recycling"] },
      /** Carbon footprint of the individual lifecycle stage */
      "carbonFootprint": { type: Number, required: true },
    }],
    /** The carbon footprint performance class that the relevant battery model per manufacturing plant corresponds to. DIN DKE Spec 99100 chapter reference: 6.3.7 */
    "carbonFootprintPerformanceClass": { type: String, required: true },
    /** A web link to get access to a public version of the study supporting the carbon footprint values. DIN DKE Spec 99100 chapter reference: 6.3.8 */
    "carbonFootprintStudy": { type: String, required: true },
    /** As a non-mandatory data attribute, the battery passport should include the battery carbon footprint in absolute terms. The absolute battery carbon footprint sho */
    "absoluteCarbonFootprint": { type: Number },
  },
  /** Dismantling information (including at least: exploded diagrams of the battery system/pack showing the location of battery cells; disassembly sequences; type and */
  "Circularity": {
    /** Dismantling and Removal information, including at least:- Exploded diagrams of the battery system/pack showing the location of battery cells- Disassembly sequen */
    "dismantlingAndRemovalInformation": [{
      /** Describes type for document e.g. Dismantling manual */
      "documentType": { type: String, required: true, enum: ["BillOfMaterial", "Model3D", "DismantlingManual", "RemovalManual", "OtherManual", "Drawing"] },
      /** Defines internet media typ to determin how to interpret the documentURL */
      "mimeType": { type: String, required: true },
      /** Link to document */
      "documentURL": { type: String, required: true },
    }],
    /** Contact details of sources for replacement spares. Postal address, including name and brand names, postal code and place, street and number, country, telephone, */
    "sparePartSources": [{
      /** Name of Supplier */
      "nameOfSupplier": { type: String, required: true },
      /** Postal address of supplier for spare parts. */
      "addressOfSupplier": {
        "addressCountry": { type: String, required: true },
        "postalCode": { type: String, required: true },
        "streetAddress": { type: String, required: true },
      },
      /** E-mail address of supplier for spare parts. */
      "emailAddressOfSupplier": { type: String, required: true },
      /** Web address of supplier for spare parts. */
      "supplierWebAddress": { type: String, required: true },
      /** Components available at supplier */
      "components": [{
        "partName": { type: String, required: true },
        /** Part Number of Component */
        "partNumber": { type: String, required: true },
      }],
    }],
    /** Share of material recovered from waste present in active materials for each battery model per year and per manufacturing plant. DIN DKE Spec 99100 chapter refer */
    "recycledContent": [{
      /** Recycled material share from pre-consumer waste (manufacturing waste, excluding run-around scrap) of the active material. */
      "preConsumerShare": { type: Number, required: true },
      /** Name of recycled material */
      "recycledMaterial": { type: String, required: true, enum: ["Cobalt", "Nickel", "Lithium", "Lead", "Cobalt", "Nickel", "Lithium", "Lead"] },
      /** Recycled material share from post-consumer waste (end-of-life scrap) of the active material. */
      "postConsumerShare": { type: Number, required: true },
    }],
    /** Safety measures and instructions should also take past negative and extreme events as well as the separate data attributes ?battery status? and ?battery composi */
    "safetyMeasures": {
      /** - Safety measures. - Necessary safety instructions to handle waste batteries, including in relation to the risks associated with, and the handling of, batteries */
      "safetyInstructions": { type: String, required: true },
      /** Usable extinguishing agents refering to classes of extinguishers (A, B, C, D, K).EUBR: Annex XIII (1a) ? Annex VI Part A (9) */
      "extinguishingAgents": [String],
    },
    /** Producer or producer responsibility organisations shall make information available to distributors and end-users on: the role of end-users in contributing to wa */
    "endOfLifeInformation": {
      /** Prevention and management of waste batteries: Point (a) of Article 60(1): Information on the role of end-users in contributing to waste prevention, including by */
      "wastePrevention": { type: String, required: true },
      /** Prevention and management of waste batteries: Point (b) of Article 60(1): Information on the role of end-users in contributing to the separate collection of was */
      "separateCollection": { type: String, required: true },
      /** Prevention and management of waste batteries: Point (c) of Article 60(1): information on the separate collection, the take back, the collection points and prepa */
      "informationOnCollection": { type: String, required: true },
    },
    /** Share of renewable material content. A renewable material is a material made of natural resources that can be replenished. DIN DKE Spec 99100 chapter reference: */
    "renewableContent": { type: Number, required: true },
  },
  /** Mandatory data: Product identification; manufacturer?s identification; manufacturing place; manufacturing date; battery category; battery weight; battery status */
  "GeneralProductInformation": {
    /** Unique identifier allowing for the unambiguous identification of each individual battery and hence each corresponding battery passport (exploration of a potenti */
    "productIdentifier": { type: String, required: true },
    /** Unique identifier allowing for the unambiguous identification of each individual battery and hence each corresponding battery passport (exploration of a potenti */
    "batteryPassportIdentifier": { type: String, required: true },
    /** Identifier of the battery model (model-level identification). Batteries shall bear a model identification allowing their identification (Art. 38(6)). DIN DKE Sp */
    "batteryModelIdentifier": { type: String, required: true },
    /** Serial number of the individual battery item (individual-level identification). Batteries shall bear a batch or serial number, or product number or another elem */
    "batterySerialNumber": { type: String, required: true },
    /** Categories relevant for the battery passport: LMT battery, ?electric vehicle battery, stationary or other industrial battery >2kWh. DIN DKE Spec chapter referen */
    "batteryCategory": { type: String, required: true, enum: ["lmt", "ev", "industrial", "stationary"] },
    /** Unambiguous identification of the manufacturer of the battery, suggested via a unique operator identifier (as "unique string of characters for the identificatio */
    "manufacturerInformation": {
      "contactName": { type: String, required: true },
      "postalAddress": {
        "addressCountry": { type: String, required: true },
        "postalCode": { type: String, required: true },
        "streetAddress": { type: String, required: true },
      },
      "identifier": { type: String, required: true },
      /** email address */
      "emailAddress": { type: String },
      /** Web address. */
      "webAddress": { type: String },
    },
    /** The manufacturing date should not only relate to the battery model, but to the battery item. The date code should comply with DIN ISO 8601 1:2020 12 and ISO 860 */
    "manufacturingDate": { type: Date, required: true },
    /** Lifecycle status of the battery. Status defined from a list, with the options suggested as follows: 'original', 'repurposed', 'reused', 'remanufactured', 'waste */
    "batteryStatus": { type: String, required: true, enum: ["Original", "Repurposed", "Reused", "Remanufactured", "Waste"] },
    /** Mass of the entire battery in kilograms. Voluntary: if the battery is defined on pack or module level: also weight of the modules and/or cells. DIN DKE Spec cha */
    "batteryMass": { type: Number, required: true },
    /** Unambiguous identification of the manufacturing facility (e.g. country, city, street, building (if needed)), suggested via a unique facility identifier (as "uni */
    "manufacturingPlace": {
      "addressCountry": { type: String, required: true },
      "postalCode": { type: String, required: true },
      "streetAddress": { type: String, required: true },
    },
    /** State the name, trade name or mark, postal address, web ad-dress, e-mail address. Suggested reporting via a unique operator identifier (see requirements of uniq */
    "operatorInformation": {
      "contactName": { type: String, required: true },
      "postalAddress": {
        "addressCountry": { type: String, required: true },
        "postalCode": { type: String, required: true },
        "streetAddress": { type: String, required: true },
      },
      "identifier": { type: String, required: true },
      /** email address */
      "emailAddress": { type: String },
      /** Web address. */
      "webAddress": { type: String },
    },
    /** Where appropriate, the battery passport must include information on the date of putting the battery into service. BR Annex VI Part A (1); Art. 3(33); Art. 38(7) */
    "puttingIntoService": { type: String, required: true },
    /** The battery passport must include information about the period for which the commercial warranty applies. DIN DKE Spec chapter reference: 6.1.3.4 */
    "warrentyPeriod": { type: String, required: true },
    /** Version of the digital product passport data schema this passport was authored against (e.g. 1.3.0). */
    "dppSchemaVersion": { type: String },
    /** Lifecycle status of the digital product passport record itself. */
    "dppStatus": { type: String, enum: ["Active", "Inactive", "Expired"] },
    /** Granularity level at which this passport applies: model, batch or individual item. */
    "dppGranularity": { type: String, enum: ["Model", "Batch", "Item"] },
    /** Timestamp of the most recent update applied to this digital product passport. */
    "dppLastUpdate": { type: Date },
    /** Unique facility identifier of the manufacturing place ("unique string of characters for the identification of locations or buildings involved in the value chain */
    "facilityIdentifier": { type: String },
  },
  /** Data model for battery labels and conformity Copyright 2024 Circulor (for and on behalf of the Battery Pass Consortium). This work is li-censed under a Creative */
  "Labels": {
    /** A battery passport must include the EU declaration of conformity. The regulation specifies the following requirements regarding the EU declaration of conformity */
    "declarationOfConformity": { type: String, required: true },
    /** URL to a document that includes results of tests reports proving compliance in the market conformity assessment procedure with the requirements as per the techn */
    "resultOfTestReport": { type: String, required: true },
    /** 'Separate collection' or 'WEEE label' indicating that a product should not be discarded as unsorted waste but must be sent to separate collection facilities for */
    "labels": [{
      "labelingSymbol": { type: String, required: true },
      /** Explanation of the meaning of all symbols and labels (including separate collection; cadmium and lead; and carbon footprint and carbon footprint performance cla */
      "labelingMeaning": {

      },
      /** Short name of required labeling subjects */
      "labelingSubject": { type: String, required: true, enum: ["SeparateCollection", "HazardousMaterial", "CarbonFootPrint", "ExtinguishingAgent"] },
    }],
  },
  /** Mandatory data: Battery chemistry; critical raw materials; materials used in the cathode, anode, and electrolyte; hazardous substances; impact of substances on  */
  "MaterialComposition": {
    /** Composition of a product in general terms by specifying the cathode and anode active material as well as electrolyte. DIN DKE Spec 99100 chapter reference: 6.5. */
    "batteryChemistry": {
      "shortName": { type: String, required: true },
      "clearName": { type: String, required: true },
    },
    /** "Component materials used" (No. 17.a-c): Naming the materials (as a composition of substances) in cathode, anode, electrolyte according to public standards, inc */
    "batteryMaterials": [{
      /** Battery component that relates to the material */
      "batteryMaterialLocation": {
        "componentName": { type: String, required: true },
        "componentId": { type: String },
      },
      /** CAS Number  */
      "batteryMaterialIdentifier": { type: String, required: true },
      /** Clear name of Material */
      "batteryMaterialName": { type: String, required: true },
      /** Weight of component material */
      "batteryMaterialMass": { type: Number, required: true },
      /** The battery passport must contain information on the critical raw materials present in the battery. The information on the critical raw materials must also be p */
      "isCriticalRawMaterial": { type: Boolean, required: true },
    }],
    /** "Hazardous substances" (No 20.a-e): Name (agreed substance nomenclature, e.g. IUPAC or chemical name) all hazardous substance (as ?any substance that poses a th */
    "hazardousSubstances": [{
      /** Battery Regulation narrows reporting to substances falling under defined hazard classes and categories of the CLP regulation. */
      "hazardousSubstanceClass": { type: String, required: true, enum: ["AcuteToxicity", "SkinCorrosionOrIrritation", "EyeDamageOrIrritation"] },
      /** Clear name of hazardous substance */
      "hazardousSubstanceName": { type: String, required: true },
      /** Concentration of hazardous substance */
      "hazardousSubstanceConcentration": { type: Number, required: true },
      /** Impact statements based on, e.g., REACH or GHS for all hazard classes applicable to substances in the battery. */
      "hazardousSubstanceImpact": [String],
      /** Hazardous substances (No. 19-23): Location on a (sub-)component-level of all hazardous substances (as ?any substance that poses a threat to human health and the */
      "hazardousSubstanceLocation": {
        "componentName": { type: String, required: true },
        "componentId": { type: String },
      },
      /** CAS identifier of hazardous substance */
      "hazardousSubstanceIdentifier": { type: String, required: true },
    }],
  },
  /** Battery performance and durability data model */
  "Performance": {
    /** This property covers all perfromance related properties */
    "batteryTechnicalProperties": {
      /** Pre-use power capability: Definition of power capability as given in Battery Regulation. Annex IV Part B, point 4 --> measurement at 80 % and 20 % SoC required. */
      "originalPowerCapability": [{
        "atSoC": { type: Number, required: true },
        "powerCapabilityAt": { type: Number, required: true },
      }],
      /** This data point describes the value of maximum permitted power the battery is rated for and reflects the data relevant for power limits. DIN DKE Spec 99100 chap */
      "ratedMaximumPower": { type: Number, required: true },
      /** Provides information on nominal/recommended charge rate (C-rate); equal to regulation definition. */
      "powerCapabilityRatio": { type: Number, required: true },
      /** The certified usable battery energy is the usable battery energy according to the procedure in the UN GTR No 22 as determined during the certification of the ve */
      "ratedEnergy": { type: Number, required: true },
      /** Expected battery lifetime expressed in cycles. The exception for non-cycle applications in Article 10 appears sensible, but is not included in the Annex XIII pr */
      "expectedNumberOfCycles": { type: Number, required: true },
      /** Initial self-discharge in % of capacity per unit of time in defined conditions (temperature range etc) as pre-use metric. DIN DKE Spec 99100 chapter reference:  */
      "initialSelfDischarge": { type: Number, required: true },
      /** Energy round trip efficiency is the ratio of the net energy delivered by a battery during a discharge test to the total energy required to restore the initial s */
      "roundtripEfficiency": { type: Number, required: true },
      /** Rated capacity is the total number of ampere-hours (Ah) that can be withdrawn from a fully charged battery under reference conditions (see BattReg Annex IV (1)) */
      "ratedCapacity": { type: Number, required: true },
      /** The battery passport can include additional information about the initial internal resistance on battery module level, if available. It should be defined and ca */
      "initialInternalResistance": [{
        /** Initial (Pre-Use) internal resistance on battery pack level. Definition of internal resistance should differ from regulation definition, as "opposition" is not  */
        "ohmicResistance": { type: Number, required: true },
        "batteryComponent": { type: String, required: true, enum: ["pack", "module", "cell"] },
      }],
      /** The battery passport must include information about the expected battery lifetime in calendar years. The update interval must be upon placement on the market an */
      "expectedLifetime": { type: Number, required: true },
      /** As a non-mandatory data point the battery passport should include the ratio between nominal battery power in W and battery energy in Wh. It aims to provide an i */
      "cRate": { type: Number },
      /** Nominal voltage the battery is rated for. DIN DKE Spec 99100 chapter reference: 6.7.2.11 */
      "nominalVoltage": { type: Number, required: true },
      /** Minimum voltage the battery is rated for. DIN DKE Spec 99100 chapter reference: 6.7.2.9 */
      "minimumVoltage": { type: Number, required: true },
      /** Maximum voltage the battery is rated for. DIN DKE Spec 99100 chapter reference: 6.7.2.10 */
      "maximumVoltage": { type: Number, required: true },
      /** The percentage of SOCE, above which the battery is still considered operational as EV battery in its current life, as provided by the economic operator. DIN DKE */
      "capacityThresholdForExhaustion": { type: Number, required: true },
      /** The exception for non-cycle applications as mentioned in "Expected lifetime: Number of charge-discharge cycles" should apply to this data attribute as well. DIN */
      "lifetimeReferenceTest": { type: String, required: true },
      /** The C-rate should be provided separately for both the charge and discharge of the battery, if applicable. The exception for non-cycle applications as mentioned  */
      "cRateLifeCycleTest": { type: Number, required: true },
      /** Upper an lower boundary of the surrounding temperature range, which the battery can safely withstand. DIN DKE Spec 99100 chapter reference: 6.7.6.3-4 */
      "temperatureRangeIdleState": {
        /** lower temperature range. */
        "minimum": { type: Number, required: true },
        /** upper temperature range. */
        "maximum": { type: Number, required: true },
      },
      /** Initial round trip energy efficiency shall be measured at reference conditions that include the specification of 50 % of cycle-life. Test methods and reference  */
      "roundTripEfficiencyAt50PercentCycleLife": { type: Number, required: true },
      /** Energy round trip efficiency fade should be calculated using the initial round trip energy efficiency and remaining round trip energy efficiency following the f */
      "roundTripEfficiencyFade": { type: Number, required: true },
      /** Power fade (in %) means the decrease over time and upon usage in the amount of power that a battery can deliver at the rated voltage. (see BattReg Annex IV (4)) */
      "powerFade": { type: Number, required: true },
    },
    /** '- Expected battery lifetime expressed in cycles, and reference test used. - Their expected life-time under the reference conditions for which they have been de */
    "batteryCondition": {
      /** The data attribute should be reported as measured for further potential processing. In addition, the normalisation by capacity may add a further useful value th */
      "energyThroughput": {
        "energyThroughputValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** The data attribute should be reported as measured for further potential processing. In addition, the normalisation by capacity may add a further useful value th */
      "capacityThroughput": {
        "capacityThroughputValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** Number of (full) charging and discharging cycles. DIN DKE Spec 99100 chapter reference: 6.7.6.4 */
      "numberOfFullCycles": {
        "numberOfFullCyclesValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** Definition based on UNECE GTR 22: The measured or on-board UBE performance at a specific point in its lifetime, expressed as a percentage of the certified usabl */
      "stateOfCertifiedEnergy": {
        "stateOfCertifiedEnergyValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** The capacity fade is the Decrease over time and upon usage in the amount of charge that a battery can deliver at the rated voltage, with respect to the original */
      "capacityFade": {
        "capacityFadeValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** Definition from UNECE GTR 22, applicable only to EVs. The energy supplied by the battery from the beginning of the test procedure used for certification until t */
      "remainingEnergy": {
        "remainingEnergyValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** The in-use data attribute on capacity, corresponding with the definition of rated capacity. DIN DKE Spec 99100 chapter reference: 6.7.2.3 */
      "remainingCapacity": {
        "remainingCapacityValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** The battery passport must contain information and data resulting from its use such as accidents. DIN DKE Spec 99100 chapter reference: 6.7.8.4 */
      "negativeEvents": [{
        /** Negative event, such as an accident. No further definition provided by regulation. */
        "negativeEvent": { type: String, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      }],
      /** The battery passport must include periodically recorded information on the operating environmental conditions, including temperature. DIN DKE Spec 99100 chapter */
      "temperatureInformation": {
        /** Cumulated time spent above the given upper boundary of temperature. */
        "timeExtremeHighTemp": { type: Number, required: true },
        /** Cumulated time spent below the given lower boundary of temperature. */
        "timeExtremeLowTemp": { type: Number, required: true },
        /** Cumulated time spent above the given upper boundary of temperature during Charging. */
        "timeExtremeHighTempCharging": { type: Number, required: true },
        /** Cumulated time spent below the given lower boundary of temperature during charging. */
        "timeExtremeLowTempCharging": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** '- Original power capability (in Watts) and limits, with temperature range when relevant. - The amount of energy that a battery is capable to provide over a giv */
      "remainingPowerCapability": {
        "remainingPowerCapabilityValue": {
          "rPCLastUpdated": { type: String, required: true },
          "atSoC": { type: Number, required: true },
          "powerCapabilityAt": { type: Number, required: true },
        },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** Evolution of self-discharge rates is the change of self-discharge over time and usage, as percentage calculated from the initial and current self-discharge rate */
      "evolutionOfSelfDischarge": {
        "evolutionOfSelfDischargeValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** The current self-discharge rate is the change of the self-discharge rate in an idle state of the battery in reference conditions (temperature etc.) at aging par */
      "currentSelfDischargingRate": {
        "currentSelfDischargingRateValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** The internal resistance increase over time and upon usage should be defined based on the ratio of current and initial values as follows: Rincrease(x) = (R(x) -  */
      "internalResistanceIncrease": [{
        "internalResistanceIncreaseValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
        "batteryComponent": { type: String, required: true, enum: ["pack", "module", "cell"] },
      }],
      /** The battery passport shall include information, where possible, about the remaining round trip energy efficiency as information on the state of health of the ba */
      "remainingRoundTripEnergyEfficiency": {
        "remainingRoundTripEnergyEfficiencyValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
      /** The Battery Pass consortium proposes to change the definition to: "available capacity in a battery expressed as a percentage of remaining capacity" to reflect u */
      "stateOfCharge": {
        "stateOfChargeValue": { type: Number, required: true },
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": { type: String, required: true },
      },
    },
  },
  /** Data model for Battery due diligence Copyright ? 2024 Circulor (for and on behalf of the Battery Pass Consortium). This work is li-censed under a Creative Commo */
  "SupplyChainDueDiligence": {
    /** The battery passport must include the �information on responsible sourcing as indicated in the report on its due diligence policy referred to in BattReg Article */
    "supplyChainDueDiligenceReport": { type: String, required: true },
    /** As a non-mandatory data attribute the battery passport should contain information on third-party supply chain assurances such as certifications, of recognised s */
    "thirdPartyAussurances": { type: String },
    /** As a non-mandatory data attribute the battery passport should contain supply chain indices to allow easy assessment for consumers on level of responsible sourci */
    "supplyChainIndicies": { type: Number },
  },
}, { timestamps: true });

export type BatteryPassportDoc = InferSchemaType<typeof batteryPassportSchema>;
export const BatteryPassport = model('BatteryPassport', batteryPassportSchema);
