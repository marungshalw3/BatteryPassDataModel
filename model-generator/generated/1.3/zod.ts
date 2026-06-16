// AUTO-GENERATED from BatteryPass/composed-schema1.3.json — do not edit by hand.
import { z } from 'zod';

export const batteryPassportSchema = z.object({
  /** The battery passport must contain carbon footprint per functional unit of the battery as declared in the battery carbon footprint declaration in accordance with */
  "CarbonFootprint": z.object({
    /** The carbon footprint of the battery, calculated as kg of carbon dioxide equivalent per one kWh of the total energy provided by the battery over its expected ser */
    "batteryCarbonFootprint": z.number(),
    /** The carbon footprint of the battery as share of total Battery Carbon Footprint, differentiated per life cycle stages raw material extraction, battery production */
    "carbonFootprintPerLifecycleStage": z.array(z.object({
      /** The description of the life cycle stage  */
      "lifecycleStage": z.enum(["RawMaterialExtraction", "MainProduction", "Distribution", "Recycling"]),
      /** Carbon footprint of the individual lifecycle stage */
      "carbonFootprint": z.number(),
    })),
    /** The carbon footprint performance class that the relevant battery model per manufacturing plant corresponds to. DIN DKE Spec 99100 chapter reference: 6.3.7 */
    "carbonFootprintPerformanceClass": z.string(),
    /** A web link to get access to a public version of the study supporting the carbon footprint values. DIN DKE Spec 99100 chapter reference: 6.3.8 */
    "carbonFootprintStudy": z.string().url(),
    /** As a non-mandatory data attribute, the battery passport should include the battery carbon footprint in absolute terms. The absolute battery carbon footprint sho */
    "absoluteCarbonFootprint": z.number().optional(),
  }),
  /** Dismantling information (including at least: exploded diagrams of the battery system/pack showing the location of battery cells; disassembly sequences; type and */
  "Circularity": z.object({
    /** Dismantling and Removal information, including at least:- Exploded diagrams of the battery system/pack showing the location of battery cells- Disassembly sequen */
    "dismantlingAndRemovalInformation": z.array(z.object({
      /** Describes type for document e.g. Dismantling manual */
      "documentType": z.enum(["BillOfMaterial", "Model3D", "DismantlingManual", "RemovalManual", "OtherManual", "Drawing"]),
      /** Defines internet media typ to determin how to interpret the documentURL */
      "mimeType": z.string(),
      /** Link to document */
      "documentURL": z.string().url(),
    })),
    /** Contact details of sources for replacement spares. Postal address, including name and brand names, postal code and place, street and number, country, telephone, */
    "sparePartSources": z.array(z.object({
      /** Name of Supplier */
      "nameOfSupplier": z.string(),
      /** Postal address of supplier for spare parts. */
      "addressOfSupplier": z.object({
        "addressCountry": z.string(),
        "postalCode": z.string(),
        "streetAddress": z.string(),
      }),
      /** E-mail address of supplier for spare parts. */
      "emailAddressOfSupplier": z.string(),
      /** Web address of supplier for spare parts. */
      "supplierWebAddress": z.string().url(),
      /** Components available at supplier */
      "components": z.array(z.object({
        "partName": z.string(),
        /** Part Number of Component */
        "partNumber": z.string(),
      })),
    })),
    /** Share of material recovered from waste present in active materials for each battery model per year and per manufacturing plant. DIN DKE Spec 99100 chapter refer */
    "recycledContent": z.array(z.object({
      /** Recycled material share from pre-consumer waste (manufacturing waste, excluding run-around scrap) of the active material. */
      "preConsumerShare": z.number(),
      /** Name of recycled material */
      "recycledMaterial": z.enum(["Cobalt", "Nickel", "Lithium", "Lead", "Cobalt", "Nickel", "Lithium", "Lead"]),
      /** Recycled material share from post-consumer waste (end-of-life scrap) of the active material. */
      "postConsumerShare": z.number(),
    })),
    /** Safety measures and instructions should also take past negative and extreme events as well as the separate data attributes ?battery status? and ?battery composi */
    "safetyMeasures": z.object({
      /** - Safety measures. - Necessary safety instructions to handle waste batteries, including in relation to the risks associated with, and the handling of, batteries */
      "safetyInstructions": z.string().url(),
      /** Usable extinguishing agents refering to classes of extinguishers (A, B, C, D, K).EUBR: Annex XIII (1a) ? Annex VI Part A (9) */
      "extinguishingAgents": z.array(z.string()),
    }),
    /** Producer or producer responsibility organisations shall make information available to distributors and end-users on: the role of end-users in contributing to wa */
    "endOfLifeInformation": z.object({
      /** Prevention and management of waste batteries: Point (a) of Article 60(1): Information on the role of end-users in contributing to waste prevention, including by */
      "wastePrevention": z.string().url(),
      /** Prevention and management of waste batteries: Point (b) of Article 60(1): Information on the role of end-users in contributing to the separate collection of was */
      "separateCollection": z.string().url(),
      /** Prevention and management of waste batteries: Point (c) of Article 60(1): information on the separate collection, the take back, the collection points and prepa */
      "informationOnCollection": z.string().url(),
    }),
    /** Share of renewable material content. A renewable material is a material made of natural resources that can be replenished. DIN DKE Spec 99100 chapter reference: */
    "renewableContent": z.number(),
  }),
  /** Mandatory data: Product identification; manufacturer?s identification; manufacturing place; manufacturing date; battery category; battery weight; battery status */
  "GeneralProductInformation": z.object({
    /** Unique identifier allowing for the unambiguous identification of each individual battery and hence each corresponding battery passport (exploration of a potenti */
    "productIdentifier": z.string(),
    /** Unique identifier allowing for the unambiguous identification of each individual battery and hence each corresponding battery passport (exploration of a potenti */
    "batteryPassportIdentifier": z.string(),
    /** Identifier of the battery model (model-level identification). Batteries shall bear a model identification allowing their identification (Art. 38(6)). DIN DKE Sp */
    "batteryModelIdentifier": z.string(),
    /** Serial number of the individual battery item (individual-level identification). Batteries shall bear a batch or serial number, or product number or another elem */
    "batterySerialNumber": z.string(),
    /** Categories relevant for the battery passport: LMT battery, ?electric vehicle battery, stationary or other industrial battery >2kWh. DIN DKE Spec chapter referen */
    "batteryCategory": z.enum(["lmt", "ev", "industrial", "stationary"]),
    /** Unambiguous identification of the manufacturer of the battery, suggested via a unique operator identifier (as "unique string of characters for the identificatio */
    "manufacturerInformation": z.object({
      "contactName": z.string(),
      "postalAddress": z.object({
        "addressCountry": z.string(),
        "postalCode": z.string(),
        "streetAddress": z.string(),
      }),
      "identifier": z.string(),
      /** email address */
      "emailAddress": z.string().optional(),
      /** Web address. */
      "webAddress": z.string().url().optional(),
    }),
    /** The manufacturing date should not only relate to the battery model, but to the battery item. The date code should comply with DIN ISO 8601 1:2020 12 and ISO 860 */
    "manufacturingDate": z.coerce.date(),
    /** Lifecycle status of the battery. Status defined from a list, with the options suggested as follows: 'original', 'repurposed', 'reused', 'remanufactured', 'waste */
    "batteryStatus": z.enum(["Original", "Repurposed", "Reused", "Remanufactured", "Waste"]),
    /** Mass of the entire battery in kilograms. Voluntary: if the battery is defined on pack or module level: also weight of the modules and/or cells. DIN DKE Spec cha */
    "batteryMass": z.number(),
    /** Unambiguous identification of the manufacturing facility (e.g. country, city, street, building (if needed)), suggested via a unique facility identifier (as "uni */
    "manufacturingPlace": z.object({
      "addressCountry": z.string(),
      "postalCode": z.string(),
      "streetAddress": z.string(),
    }),
    /** State the name, trade name or mark, postal address, web ad-dress, e-mail address. Suggested reporting via a unique operator identifier (see requirements of uniq */
    "operatorInformation": z.object({
      "contactName": z.string(),
      "postalAddress": z.object({
        "addressCountry": z.string(),
        "postalCode": z.string(),
        "streetAddress": z.string(),
      }),
      "identifier": z.string(),
      /** email address */
      "emailAddress": z.string().optional(),
      /** Web address. */
      "webAddress": z.string().url().optional(),
    }),
    /** Where appropriate, the battery passport must include information on the date of putting the battery into service. BR Annex VI Part A (1); Art. 3(33); Art. 38(7) */
    "puttingIntoService": z.string(),
    /** The battery passport must include information about the period for which the commercial warranty applies. DIN DKE Spec chapter reference: 6.1.3.4 */
    "warrentyPeriod": z.string(),
    /** Version of the digital product passport data schema this passport was authored against (e.g. 1.3.0). */
    "dppSchemaVersion": z.string().optional(),
    /** Lifecycle status of the digital product passport record itself. */
    "dppStatus": z.enum(["Active", "Inactive", "Expired"]).optional(),
    /** Granularity level at which this passport applies: model, batch or individual item. */
    "dppGranularity": z.enum(["Model", "Batch", "Item"]).optional(),
    /** Timestamp of the most recent update applied to this digital product passport. */
    "dppLastUpdate": z.coerce.date().optional(),
    /** Unique facility identifier of the manufacturing place ("unique string of characters for the identification of locations or buildings involved in the value chain */
    "facilityIdentifier": z.string().optional(),
  }),
  /** Data model for battery labels and conformity Copyright 2024 Circulor (for and on behalf of the Battery Pass Consortium). This work is li-censed under a Creative */
  "Labels": z.object({
    /** A battery passport must include the EU declaration of conformity. The regulation specifies the following requirements regarding the EU declaration of conformity */
    "declarationOfConformity": z.string().url(),
    /** URL to a document that includes results of tests reports proving compliance in the market conformity assessment procedure with the requirements as per the techn */
    "resultOfTestReport": z.string().url(),
    /** 'Separate collection' or 'WEEE label' indicating that a product should not be discarded as unsorted waste but must be sent to separate collection facilities for */
    "labels": z.array(z.object({
      "labelingSymbol": z.string().url(),
      /** Explanation of the meaning of all symbols and labels (including separate collection; cadmium and lead; and carbon footprint and carbon footprint performance cla */
      "labelingMeaning": z.object({

      }),
      /** Short name of required labeling subjects */
      "labelingSubject": z.enum(["SeparateCollection", "HazardousMaterial", "CarbonFootPrint", "ExtinguishingAgent"]),
    })),
  }),
  /** Mandatory data: Battery chemistry; critical raw materials; materials used in the cathode, anode, and electrolyte; hazardous substances; impact of substances on  */
  "MaterialComposition": z.object({
    /** Composition of a product in general terms by specifying the cathode and anode active material as well as electrolyte. DIN DKE Spec 99100 chapter reference: 6.5. */
    "batteryChemistry": z.object({
      "shortName": z.string(),
      "clearName": z.string(),
    }),
    /** "Component materials used" (No. 17.a-c): Naming the materials (as a composition of substances) in cathode, anode, electrolyte according to public standards, inc */
    "batteryMaterials": z.array(z.object({
      /** Battery component that relates to the material */
      "batteryMaterialLocation": z.object({
        "componentName": z.string(),
        "componentId": z.string().optional(),
      }),
      /** CAS Number  */
      "batteryMaterialIdentifier": z.string(),
      /** Clear name of Material */
      "batteryMaterialName": z.string(),
      /** Weight of component material */
      "batteryMaterialMass": z.number(),
      /** The battery passport must contain information on the critical raw materials present in the battery. The information on the critical raw materials must also be p */
      "isCriticalRawMaterial": z.boolean(),
    })),
    /** "Hazardous substances" (No 20.a-e): Name (agreed substance nomenclature, e.g. IUPAC or chemical name) all hazardous substance (as ?any substance that poses a th */
    "hazardousSubstances": z.array(z.object({
      /** Battery Regulation narrows reporting to substances falling under defined hazard classes and categories of the CLP regulation. */
      "hazardousSubstanceClass": z.enum(["AcuteToxicity", "SkinCorrosionOrIrritation", "EyeDamageOrIrritation"]),
      /** Clear name of hazardous substance */
      "hazardousSubstanceName": z.string(),
      /** Concentration of hazardous substance */
      "hazardousSubstanceConcentration": z.number(),
      /** Impact statements based on, e.g., REACH or GHS for all hazard classes applicable to substances in the battery. */
      "hazardousSubstanceImpact": z.array(z.string()),
      /** Hazardous substances (No. 19-23): Location on a (sub-)component-level of all hazardous substances (as ?any substance that poses a threat to human health and the */
      "hazardousSubstanceLocation": z.object({
        "componentName": z.string(),
        "componentId": z.string().optional(),
      }),
      /** CAS identifier of hazardous substance */
      "hazardousSubstanceIdentifier": z.string(),
    })),
  }),
  /** Battery performance and durability data model */
  "Performance": z.object({
    /** This property covers all perfromance related properties */
    "batteryTechnicalProperties": z.object({
      /** Pre-use power capability: Definition of power capability as given in Battery Regulation. Annex IV Part B, point 4 --> measurement at 80 % and 20 % SoC required. */
      "originalPowerCapability": z.array(z.object({
        "atSoC": z.number(),
        "powerCapabilityAt": z.number(),
      })),
      /** This data point describes the value of maximum permitted power the battery is rated for and reflects the data relevant for power limits. DIN DKE Spec 99100 chap */
      "ratedMaximumPower": z.number(),
      /** Provides information on nominal/recommended charge rate (C-rate); equal to regulation definition. */
      "powerCapabilityRatio": z.number(),
      /** The certified usable battery energy is the usable battery energy according to the procedure in the UN GTR No 22 as determined during the certification of the ve */
      "ratedEnergy": z.number(),
      /** Expected battery lifetime expressed in cycles. The exception for non-cycle applications in Article 10 appears sensible, but is not included in the Annex XIII pr */
      "expectedNumberOfCycles": z.number(),
      /** Initial self-discharge in % of capacity per unit of time in defined conditions (temperature range etc) as pre-use metric. DIN DKE Spec 99100 chapter reference:  */
      "initialSelfDischarge": z.number(),
      /** Energy round trip efficiency is the ratio of the net energy delivered by a battery during a discharge test to the total energy required to restore the initial s */
      "roundtripEfficiency": z.number(),
      /** Rated capacity is the total number of ampere-hours (Ah) that can be withdrawn from a fully charged battery under reference conditions (see BattReg Annex IV (1)) */
      "ratedCapacity": z.number(),
      /** The battery passport can include additional information about the initial internal resistance on battery module level, if available. It should be defined and ca */
      "initialInternalResistance": z.array(z.object({
        /** Initial (Pre-Use) internal resistance on battery pack level. Definition of internal resistance should differ from regulation definition, as "opposition" is not  */
        "ohmicResistance": z.number(),
        "batteryComponent": z.enum(["pack", "module", "cell"]),
      })),
      /** The battery passport must include information about the expected battery lifetime in calendar years. The update interval must be upon placement on the market an */
      "expectedLifetime": z.number(),
      /** As a non-mandatory data point the battery passport should include the ratio between nominal battery power in W and battery energy in Wh. It aims to provide an i */
      "cRate": z.number().optional(),
      /** Nominal voltage the battery is rated for. DIN DKE Spec 99100 chapter reference: 6.7.2.11 */
      "nominalVoltage": z.number(),
      /** Minimum voltage the battery is rated for. DIN DKE Spec 99100 chapter reference: 6.7.2.9 */
      "minimumVoltage": z.number(),
      /** Maximum voltage the battery is rated for. DIN DKE Spec 99100 chapter reference: 6.7.2.10 */
      "maximumVoltage": z.number(),
      /** The percentage of SOCE, above which the battery is still considered operational as EV battery in its current life, as provided by the economic operator. DIN DKE */
      "capacityThresholdForExhaustion": z.number(),
      /** The exception for non-cycle applications as mentioned in "Expected lifetime: Number of charge-discharge cycles" should apply to this data attribute as well. DIN */
      "lifetimeReferenceTest": z.string().url(),
      /** The C-rate should be provided separately for both the charge and discharge of the battery, if applicable. The exception for non-cycle applications as mentioned  */
      "cRateLifeCycleTest": z.number(),
      /** Upper an lower boundary of the surrounding temperature range, which the battery can safely withstand. DIN DKE Spec 99100 chapter reference: 6.7.6.3-4 */
      "temperatureRangeIdleState": z.object({
        /** lower temperature range. */
        "minimum": z.number(),
        /** upper temperature range. */
        "maximum": z.number(),
      }),
      /** Initial round trip energy efficiency shall be measured at reference conditions that include the specification of 50 % of cycle-life. Test methods and reference  */
      "roundTripEfficiencyAt50PercentCycleLife": z.number(),
      /** Energy round trip efficiency fade should be calculated using the initial round trip energy efficiency and remaining round trip energy efficiency following the f */
      "roundTripEfficiencyFade": z.number(),
      /** Power fade (in %) means the decrease over time and upon usage in the amount of power that a battery can deliver at the rated voltage. (see BattReg Annex IV (4)) */
      "powerFade": z.number(),
    }),
    /** '- Expected battery lifetime expressed in cycles, and reference test used. - Their expected life-time under the reference conditions for which they have been de */
    "batteryCondition": z.object({
      /** The data attribute should be reported as measured for further potential processing. In addition, the normalisation by capacity may add a further useful value th */
      "energyThroughput": z.object({
        "energyThroughputValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** The data attribute should be reported as measured for further potential processing. In addition, the normalisation by capacity may add a further useful value th */
      "capacityThroughput": z.object({
        "capacityThroughputValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** Number of (full) charging and discharging cycles. DIN DKE Spec 99100 chapter reference: 6.7.6.4 */
      "numberOfFullCycles": z.object({
        "numberOfFullCyclesValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** Definition based on UNECE GTR 22: The measured or on-board UBE performance at a specific point in its lifetime, expressed as a percentage of the certified usabl */
      "stateOfCertifiedEnergy": z.object({
        "stateOfCertifiedEnergyValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** The capacity fade is the Decrease over time and upon usage in the amount of charge that a battery can deliver at the rated voltage, with respect to the original */
      "capacityFade": z.object({
        "capacityFadeValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** Definition from UNECE GTR 22, applicable only to EVs. The energy supplied by the battery from the beginning of the test procedure used for certification until t */
      "remainingEnergy": z.object({
        "remainingEnergyValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** The in-use data attribute on capacity, corresponding with the definition of rated capacity. DIN DKE Spec 99100 chapter reference: 6.7.2.3 */
      "remainingCapacity": z.object({
        "remainingCapacityValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** The battery passport must contain information and data resulting from its use such as accidents. DIN DKE Spec 99100 chapter reference: 6.7.8.4 */
      "negativeEvents": z.array(z.object({
        /** Negative event, such as an accident. No further definition provided by regulation. */
        "negativeEvent": z.string(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      })),
      /** The battery passport must include periodically recorded information on the operating environmental conditions, including temperature. DIN DKE Spec 99100 chapter */
      "temperatureInformation": z.object({
        /** Cumulated time spent above the given upper boundary of temperature. */
        "timeExtremeHighTemp": z.number(),
        /** Cumulated time spent below the given lower boundary of temperature. */
        "timeExtremeLowTemp": z.number(),
        /** Cumulated time spent above the given upper boundary of temperature during Charging. */
        "timeExtremeHighTempCharging": z.number(),
        /** Cumulated time spent below the given lower boundary of temperature during charging. */
        "timeExtremeLowTempCharging": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** '- Original power capability (in Watts) and limits, with temperature range when relevant. - The amount of energy that a battery is capable to provide over a giv */
      "remainingPowerCapability": z.object({
        "remainingPowerCapabilityValue": z.object({
          "rPCLastUpdated": z.string(),
          "atSoC": z.number(),
          "powerCapabilityAt": z.number(),
        }),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** Evolution of self-discharge rates is the change of self-discharge over time and usage, as percentage calculated from the initial and current self-discharge rate */
      "evolutionOfSelfDischarge": z.object({
        "evolutionOfSelfDischargeValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** The current self-discharge rate is the change of the self-discharge rate in an idle state of the battery in reference conditions (temperature etc.) at aging par */
      "currentSelfDischargingRate": z.object({
        "currentSelfDischargingRateValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** The internal resistance increase over time and upon usage should be defined based on the ratio of current and initial values as follows: Rincrease(x) = (R(x) -  */
      "internalResistanceIncrease": z.array(z.object({
        "internalResistanceIncreaseValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
        "batteryComponent": z.enum(["pack", "module", "cell"]),
      })),
      /** The battery passport shall include information, where possible, about the remaining round trip energy efficiency as information on the state of health of the ba */
      "remainingRoundTripEnergyEfficiency": z.object({
        "remainingRoundTripEnergyEfficiencyValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
      /** The Battery Pass consortium proposes to change the definition to: "available capacity in a battery expressed as a percentage of remaining capacity" to reflect u */
      "stateOfCharge": z.object({
        "stateOfChargeValue": z.number(),
        /** Timestamp for dynamic data attributes show the last update time. */
        "lastUpdate": z.string(),
      }),
    }),
  }),
  /** Data model for Battery due diligence Copyright ? 2024 Circulor (for and on behalf of the Battery Pass Consortium). This work is li-censed under a Creative Commo */
  "SupplyChainDueDiligence": z.object({
    /** The battery passport must include the �information on responsible sourcing as indicated in the report on its due diligence policy referred to in BattReg Article */
    "supplyChainDueDiligenceReport": z.string().url(),
    /** As a non-mandatory data attribute the battery passport should contain information on third-party supply chain assurances such as certifications, of recognised s */
    "thirdPartyAussurances": z.string().url().optional(),
    /** As a non-mandatory data attribute the battery passport should contain supply chain indices to allow easy assessment for consumers on level of responsible sourci */
    "supplyChainIndicies": z.number().optional(),
  }),
});

export type BatteryPassport = z.infer<typeof batteryPassportSchema>;
