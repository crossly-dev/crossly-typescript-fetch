import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountCodeRequestRulesLimitsRegions {
  allowCountries?: Array<string>;
  blockCountries?: Array<string>;
  allowStates?: Array<string>;
  blockStates?: Array<string>;
  allowPostalPrefixes?: Array<string>;
  blockPostalPrefixes?: Array<string>;
  caps?: Array<{ [key: string]: any; }>;
}

export function CreateDiscountCodeRequestRulesLimitsRegionsFromJSON(json: any): CreateDiscountCodeRequestRulesLimitsRegions {
  return CreateDiscountCodeRequestRulesLimitsRegionsFromJSONTyped(json, false);
}

export function CreateDiscountCodeRequestRulesLimitsRegionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesLimitsRegions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'allowCountries': !exists(json, 'allowCountries') ? undefined : json['allowCountries'],
    'blockCountries': !exists(json, 'blockCountries') ? undefined : json['blockCountries'],
    'allowStates': !exists(json, 'allowStates') ? undefined : json['allowStates'],
    'blockStates': !exists(json, 'blockStates') ? undefined : json['blockStates'],
    'allowPostalPrefixes': !exists(json, 'allowPostalPrefixes') ? undefined : json['allowPostalPrefixes'],
    'blockPostalPrefixes': !exists(json, 'blockPostalPrefixes') ? undefined : json['blockPostalPrefixes'],
    'caps': !exists(json, 'caps') ? undefined : json['caps'],
  };
}

export function CreateDiscountCodeRequestRulesLimitsRegionsToJSON(value?: CreateDiscountCodeRequestRulesLimitsRegions | null): any {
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

