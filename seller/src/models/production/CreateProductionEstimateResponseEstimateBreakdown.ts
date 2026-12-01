import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductionEstimateResponseEstimateBreakdown {
  unitFobCents: number;
  goodsCents: number;
  toolingCents: number;
  samplesCents: number;
  freightCents: number;
  dutyCents: number;
  qcCents: number;
  threeplCents: number;
  preSafetyCents: number;
  safetyMultiplier: number;
}

export function CreateProductionEstimateResponseEstimateBreakdownFromJSON(json: any): CreateProductionEstimateResponseEstimateBreakdown {
  return CreateProductionEstimateResponseEstimateBreakdownFromJSONTyped(json, false);
}

export function CreateProductionEstimateResponseEstimateBreakdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionEstimateResponseEstimateBreakdown {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unitFobCents': json['unitFobCents'],
    'goodsCents': json['goodsCents'],
    'toolingCents': json['toolingCents'],
    'samplesCents': json['samplesCents'],
    'freightCents': json['freightCents'],
    'dutyCents': json['dutyCents'],
    'qcCents': json['qcCents'],
    'threeplCents': json['threeplCents'],
    'preSafetyCents': json['preSafetyCents'],
    'safetyMultiplier': json['safetyMultiplier'],
  };
}

export function CreateProductionEstimateResponseEstimateBreakdownToJSON(value?: CreateProductionEstimateResponseEstimateBreakdown | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unitFobCents': value.unitFobCents,
    'goodsCents': value.goodsCents,
    'toolingCents': value.toolingCents,
    'samplesCents': value.samplesCents,
    'freightCents': value.freightCents,
    'dutyCents': value.dutyCents,
    'qcCents': value.qcCents,
    'threeplCents': value.threeplCents,
    'preSafetyCents': value.preSafetyCents,
    'safetyMultiplier': value.safetyMultiplier,
  };
}

