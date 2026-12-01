import { exists, mapValues } from '../../runtime.ts';
export interface UpdateCustomerFlagRequest {
  vip?: boolean;
  problem?: boolean;
}

export function UpdateCustomerFlagRequestFromJSON(json: any): UpdateCustomerFlagRequest {
  return UpdateCustomerFlagRequestFromJSONTyped(json, false);
}

export function UpdateCustomerFlagRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCustomerFlagRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vip': !exists(json, 'vip') ? undefined : json['vip'],
    'problem': !exists(json, 'problem') ? undefined : json['problem'],
  };
}

export function UpdateCustomerFlagRequestToJSON(value?: UpdateCustomerFlagRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vip': value.vip,
    'problem': value.problem,
  };
}

