import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldSpaceEventRsvpRequest {
  going: boolean;
}

export function CreateWorldSpaceEventRsvpRequestFromJSON(json: any): CreateWorldSpaceEventRsvpRequest {
  return CreateWorldSpaceEventRsvpRequestFromJSONTyped(json, false);
}

export function CreateWorldSpaceEventRsvpRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceEventRsvpRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'going': json['going'],
  };
}

export function CreateWorldSpaceEventRsvpRequestToJSON(value?: CreateWorldSpaceEventRsvpRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'going': value.going,
  };
}

