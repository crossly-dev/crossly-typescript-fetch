import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldStaffApplicationDecideRequest {
  decision: CreateWorldStaffApplicationDecideRequestDecisionEnum;
}

export enum CreateWorldStaffApplicationDecideRequestDecisionEnum {
  Accept = 'accept',
  Decline = 'decline'
}

export function CreateWorldStaffApplicationDecideRequestFromJSON(json: any): CreateWorldStaffApplicationDecideRequest {
  return CreateWorldStaffApplicationDecideRequestFromJSONTyped(json, false);
}

export function CreateWorldStaffApplicationDecideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffApplicationDecideRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decision': json['decision'],
  };
}

export function CreateWorldStaffApplicationDecideRequestToJSON(value?: CreateWorldStaffApplicationDecideRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decision': value.decision,
  };
}

