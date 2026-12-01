import { exists, mapValues } from '../../runtime.ts';
/**
 * Deterministic (NO-AI) applicability hint for the heavyweight optional
 * form sections (vehicle compatibility, EU EPR / energy label, hazmat).
 * Computed from the resolved category + seller region via
 * `applicableOptionalSections`; the form pre-checks each section's
 * "this item needs …" toggle from it. Additive + best-effort.
 */
export interface CreateMagicScanSynthesizeResponsePayloadSectionApplicability {
  /**
   * eBay Motors / Parts vehicle-fitment (compatibilityList).
   */
  vehicleCompat: boolean;
  /**
   * EU/UK Extended Producer Responsibility (packaging/e-waste schemes).
   */
  epr: boolean;
  /**
   * EU energy-efficiency label (fridges, TVs, lighting, appliances).
   */
  energyLabel: boolean;
  /**
   * Hazmat classification (battery/aerosol/flammable/liquid/chemical).
   */
  hazmat: boolean;
}

export function CreateMagicScanSynthesizeResponsePayloadSectionApplicabilityFromJSON(json: any): CreateMagicScanSynthesizeResponsePayloadSectionApplicability {
  return CreateMagicScanSynthesizeResponsePayloadSectionApplicabilityFromJSONTyped(json, false);
}

export function CreateMagicScanSynthesizeResponsePayloadSectionApplicabilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanSynthesizeResponsePayloadSectionApplicability {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vehicleCompat': json['vehicleCompat'],
    'epr': json['epr'],
    'energyLabel': json['energyLabel'],
    'hazmat': json['hazmat'],
  };
}

export function CreateMagicScanSynthesizeResponsePayloadSectionApplicabilityToJSON(value?: CreateMagicScanSynthesizeResponsePayloadSectionApplicability | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vehicleCompat': value.vehicleCompat,
    'epr': value.epr,
    'energyLabel': value.energyLabel,
    'hazmat': value.hazmat,
  };
}

