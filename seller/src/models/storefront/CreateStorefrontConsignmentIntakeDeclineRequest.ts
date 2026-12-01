import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontConsignmentIntakeDeclineRequest {
  reason?: string | null;
}

export function CreateStorefrontConsignmentIntakeDeclineRequestFromJSON(json: any): CreateStorefrontConsignmentIntakeDeclineRequest {
  return CreateStorefrontConsignmentIntakeDeclineRequestFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentIntakeDeclineRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentIntakeDeclineRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateStorefrontConsignmentIntakeDeclineRequestToJSON(value?: CreateStorefrontConsignmentIntakeDeclineRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
  };
}

