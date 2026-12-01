import { exists, mapValues } from '../../runtime.ts';
export interface UpdatePolicyPresetRequest {
  name?: string;
  policy?: { [key: string]: any; };
  isDefault?: boolean;
}

export function UpdatePolicyPresetRequestFromJSON(json: any): UpdatePolicyPresetRequest {
  return UpdatePolicyPresetRequestFromJSONTyped(json, false);
}

export function UpdatePolicyPresetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyPresetRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'policy': !exists(json, 'policy') ? undefined : json['policy'],
    'isDefault': !exists(json, 'isDefault') ? undefined : json['isDefault'],
  };
}

export function UpdatePolicyPresetRequestToJSON(value?: UpdatePolicyPresetRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'policy': value.policy,
    'isDefault': value.isDefault,
  };
}

