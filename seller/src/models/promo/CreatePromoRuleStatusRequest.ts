import { exists, mapValues } from '../../runtime.ts';
export interface CreatePromoRuleStatusRequest {
  status: CreatePromoRuleStatusRequestStatusEnum;
}

export enum CreatePromoRuleStatusRequestStatusEnum {
  Active = 'active',
  Paused = 'paused',
  Archived = 'archived'
}

export function CreatePromoRuleStatusRequestFromJSON(json: any): CreatePromoRuleStatusRequest {
  return CreatePromoRuleStatusRequestFromJSONTyped(json, false);
}

export function CreatePromoRuleStatusRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRuleStatusRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
  };
}

export function CreatePromoRuleStatusRequestToJSON(value?: CreatePromoRuleStatusRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
  };
}

