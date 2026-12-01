import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceReservedServerRequest {
  placeId: string;
  label?: string;
  ttlHours?: number;
}

export function CreateWorldExperienceReservedServerRequestFromJSON(json: any): CreateWorldExperienceReservedServerRequest {
  return CreateWorldExperienceReservedServerRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceReservedServerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceReservedServerRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'placeId': json['placeId'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'ttlHours': !exists(json, 'ttlHours') ? undefined : json['ttlHours'],
  };
}

export function CreateWorldExperienceReservedServerRequestToJSON(value?: CreateWorldExperienceReservedServerRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'placeId': value.placeId,
    'label': value.label,
    'ttlHours': value.ttlHours,
  };
}

