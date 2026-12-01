import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceTransferRequestRequest {
  to: string;
  note?: string;
}

export function CreateWorldExperienceTransferRequestRequestFromJSON(json: any): CreateWorldExperienceTransferRequestRequest {
  return CreateWorldExperienceTransferRequestRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceTransferRequestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceTransferRequestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'to': json['to'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateWorldExperienceTransferRequestRequestToJSON(value?: CreateWorldExperienceTransferRequestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'to': value.to,
    'note': value.note,
  };
}

