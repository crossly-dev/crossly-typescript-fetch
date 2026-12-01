import { exists, mapValues } from '../../runtime.ts';
export interface GetCosmDesignerTermResponseDataPolicy {
  version: number;
  resaleAllowed: boolean;
  maxResaleBaseUnits?: string | null;
  minResaleBaseUnits?: string | null;
  secondaryRoyaltyBps: number;
  chainEnforceable: boolean;
  frozen: boolean;
}

export function GetCosmDesignerTermResponseDataPolicyFromJSON(json: any): GetCosmDesignerTermResponseDataPolicy {
  return GetCosmDesignerTermResponseDataPolicyFromJSONTyped(json, false);
}

export function GetCosmDesignerTermResponseDataPolicyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerTermResponseDataPolicy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'resaleAllowed': json['resaleAllowed'],
    'maxResaleBaseUnits': !exists(json, 'maxResaleBaseUnits') ? undefined : json['maxResaleBaseUnits'],
    'minResaleBaseUnits': !exists(json, 'minResaleBaseUnits') ? undefined : json['minResaleBaseUnits'],
    'secondaryRoyaltyBps': json['secondaryRoyaltyBps'],
    'chainEnforceable': json['chainEnforceable'],
    'frozen': json['frozen'],
  };
}

export function GetCosmDesignerTermResponseDataPolicyToJSON(value?: GetCosmDesignerTermResponseDataPolicy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'resaleAllowed': value.resaleAllowed,
    'maxResaleBaseUnits': value.maxResaleBaseUnits,
    'minResaleBaseUnits': value.minResaleBaseUnits,
    'secondaryRoyaltyBps': value.secondaryRoyaltyBps,
    'chainEnforceable': value.chainEnforceable,
    'frozen': value.frozen,
  };
}

