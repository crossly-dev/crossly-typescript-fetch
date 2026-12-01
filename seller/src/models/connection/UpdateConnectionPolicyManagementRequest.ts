import { exists, mapValues } from '../../runtime.ts';
export interface UpdateConnectionPolicyManagementRequest {
  managed: boolean;
}

export function UpdateConnectionPolicyManagementRequestFromJSON(json: any): UpdateConnectionPolicyManagementRequest {
  return UpdateConnectionPolicyManagementRequestFromJSONTyped(json, false);
}

export function UpdateConnectionPolicyManagementRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionPolicyManagementRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'managed': json['managed'],
  };
}

export function UpdateConnectionPolicyManagementRequestToJSON(value?: UpdateConnectionPolicyManagementRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'managed': value.managed,
  };
}

