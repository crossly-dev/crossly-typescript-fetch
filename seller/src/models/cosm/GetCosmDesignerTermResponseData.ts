import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmDesignerTermResponseDataPolicy,
  GetCosmDesignerTermResponseDataPolicyFromJSON,
  GetCosmDesignerTermResponseDataPolicyFromJSONTyped,
  GetCosmDesignerTermResponseDataPolicyToJSON,
} from './GetCosmDesignerTermResponseDataPolicy.ts';
import {
  GetCosmDesignerTermResponseDataRates,
  GetCosmDesignerTermResponseDataRatesFromJSON,
  GetCosmDesignerTermResponseDataRatesFromJSONTyped,
  GetCosmDesignerTermResponseDataRatesToJSON,
} from './GetCosmDesignerTermResponseDataRates.ts';

export interface GetCosmDesignerTermResponseData {
  policy?: GetCosmDesignerTermResponseDataPolicy | null;
  chainUnlocked: boolean;
  rates: GetCosmDesignerTermResponseDataRates;
}

export function GetCosmDesignerTermResponseDataFromJSON(json: any): GetCosmDesignerTermResponseData {
  return GetCosmDesignerTermResponseDataFromJSONTyped(json, false);
}

export function GetCosmDesignerTermResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerTermResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'policy': !exists(json, 'policy') ? undefined : GetCosmDesignerTermResponseDataPolicyFromJSON(json['policy']),
    'chainUnlocked': json['chainUnlocked'],
    'rates': GetCosmDesignerTermResponseDataRatesFromJSON(json['rates']),
  };
}

export function GetCosmDesignerTermResponseDataToJSON(value?: GetCosmDesignerTermResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'policy': GetCosmDesignerTermResponseDataPolicyToJSON(value.policy),
    'chainUnlocked': value.chainUnlocked,
    'rates': GetCosmDesignerTermResponseDataRatesToJSON(value.rates),
  };
}

