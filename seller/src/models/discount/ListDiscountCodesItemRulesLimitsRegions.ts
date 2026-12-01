import { exists, mapValues } from '../../runtime.ts';
export interface ListDiscountCodesItemRulesLimitsRegions {
  allowCountries: Array<string>;
  blockCountries: Array<string>;
  allowStates: Array<string>;
  blockStates: Array<string>;
  allowPostalPrefixes: Array<string>;
  blockPostalPrefixes: Array<string>;
  caps: Array<{ [key: string]: any; }>;
}

export function ListDiscountCodesItemRulesLimitsRegionsFromJSON(json: any): ListDiscountCodesItemRulesLimitsRegions {
  return ListDiscountCodesItemRulesLimitsRegionsFromJSONTyped(json, false);
}

export function ListDiscountCodesItemRulesLimitsRegionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesLimitsRegions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'allowCountries': json['allowCountries'],
    'blockCountries': json['blockCountries'],
    'allowStates': json['allowStates'],
    'blockStates': json['blockStates'],
    'allowPostalPrefixes': json['allowPostalPrefixes'],
    'blockPostalPrefixes': json['blockPostalPrefixes'],
    'caps': json['caps'],
  };
}

export function ListDiscountCodesItemRulesLimitsRegionsToJSON(value?: ListDiscountCodesItemRulesLimitsRegions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'allowCountries': value.allowCountries,
    'blockCountries': value.blockCountries,
    'allowStates': value.allowStates,
    'blockStates': value.blockStates,
    'allowPostalPrefixes': value.allowPostalPrefixes,
    'blockPostalPrefixes': value.blockPostalPrefixes,
    'caps': value.caps,
  };
}

