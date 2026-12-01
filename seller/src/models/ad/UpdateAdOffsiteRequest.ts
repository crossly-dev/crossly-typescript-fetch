import { exists, mapValues } from '../../runtime.ts';
export interface UpdateAdOffsiteRequest {
  enabled: boolean;
  maxOffsiteShareBps?: number;
  minReturnBps?: number;
  returnWindowDays?: number;
  allowedNetworks?: Array<string>;
}

export function UpdateAdOffsiteRequestFromJSON(json: any): UpdateAdOffsiteRequest {
  return UpdateAdOffsiteRequestFromJSONTyped(json, false);
}

export function UpdateAdOffsiteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAdOffsiteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'maxOffsiteShareBps': !exists(json, 'maxOffsiteShareBps') ? undefined : json['maxOffsiteShareBps'],
    'minReturnBps': !exists(json, 'minReturnBps') ? undefined : json['minReturnBps'],
    'returnWindowDays': !exists(json, 'returnWindowDays') ? undefined : json['returnWindowDays'],
    'allowedNetworks': !exists(json, 'allowedNetworks') ? undefined : json['allowedNetworks'],
  };
}

export function UpdateAdOffsiteRequestToJSON(value?: UpdateAdOffsiteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'maxOffsiteShareBps': value.maxOffsiteShareBps,
    'minReturnBps': value.minReturnBps,
    'returnWindowDays': value.returnWindowDays,
    'allowedNetworks': value.allowedNetworks,
  };
}

