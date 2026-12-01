import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionCheckInRequest {
  exhibitorId?: string | null;
}

export function CreateWorldConventionCheckInRequestFromJSON(json: any): CreateWorldConventionCheckInRequest {
  return CreateWorldConventionCheckInRequestFromJSONTyped(json, false);
}

export function CreateWorldConventionCheckInRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionCheckInRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'exhibitorId': !exists(json, 'exhibitorId') ? undefined : json['exhibitorId'],
  };
}

export function CreateWorldConventionCheckInRequestToJSON(value?: CreateWorldConventionCheckInRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'exhibitorId': value.exhibitorId,
  };
}

