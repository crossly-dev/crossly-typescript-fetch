import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlying {
  underlying: string;
  name: string;
  spotCents?: number | null;
  requirementCents: number;
  worst?: { [key: string]: any; } | null;
  floorCents: number;
  offsets: Array<string>;
}

export function GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlyingFromJSON(json: any): GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlying {
  return GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlyingFromJSONTyped(json, false);
}

export function GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlyingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlying {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'underlying': json['underlying'],
    'name': json['name'],
    'spotCents': !exists(json, 'spotCents') ? undefined : json['spotCents'],
    'requirementCents': json['requirementCents'],
    'worst': !exists(json, 'worst') ? undefined : json['worst'],
    'floorCents': json['floorCents'],
    'offsets': json['offsets'],
  };
}

export function GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlyingToJSON(value?: GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlying | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'underlying': value.underlying,
    'name': value.name,
    'spotCents': value.spotCents,
    'requirementCents': value.requirementCents,
    'worst': value.worst,
    'floorCents': value.floorCents,
    'offsets': value.offsets,
  };
}

