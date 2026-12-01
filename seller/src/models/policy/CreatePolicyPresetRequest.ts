import { exists, mapValues } from '../../runtime.ts';
export interface CreatePolicyPresetRequest {
  kind: CreatePolicyPresetRequestKindEnum;
  name: string;
  /**
   * Absent or {} = a copy of the current default of this kind (else a starter policy).
   */
  policy?: { [key: string]: any; };
  isDefault?: boolean;
}

export enum CreatePolicyPresetRequestKindEnum {
  Shipping = 'shipping',
  Pricing = 'pricing',
  Return = 'return',
  Payment = 'payment'
}

export function CreatePolicyPresetRequestFromJSON(json: any): CreatePolicyPresetRequest {
  return CreatePolicyPresetRequestFromJSONTyped(json, false);
}

export function CreatePolicyPresetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePolicyPresetRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'name': json['name'],
    'policy': !exists(json, 'policy') ? undefined : json['policy'],
    'isDefault': !exists(json, 'isDefault') ? undefined : json['isDefault'],
  };
}

export function CreatePolicyPresetRequestToJSON(value?: CreatePolicyPresetRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'name': value.name,
    'policy': value.policy,
    'isDefault': value.isDefault,
  };
}

