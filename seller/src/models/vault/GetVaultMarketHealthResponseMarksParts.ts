import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHealthResponseMarksParts {
  items: number;
  units: number;
  valueCents: number;
  shareBps: number;
  label: string;
  text: string;
  quality: GetVaultMarketHealthResponseMarksPartsQualityEnum;
}

export enum GetVaultMarketHealthResponseMarksPartsQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketHealthResponseMarksPartsFromJSON(json: any): GetVaultMarketHealthResponseMarksParts {
  return GetVaultMarketHealthResponseMarksPartsFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseMarksPartsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseMarksParts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': json['items'],
    'units': json['units'],
    'valueCents': json['valueCents'],
    'shareBps': json['shareBps'],
    'label': json['label'],
    'text': json['text'],
    'quality': json['quality'],
  };
}

export function GetVaultMarketHealthResponseMarksPartsToJSON(value?: GetVaultMarketHealthResponseMarksParts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': value.items,
    'units': value.units,
    'valueCents': value.valueCents,
    'shareBps': value.shareBps,
    'label': value.label,
    'text': value.text,
    'quality': value.quality,
  };
}

