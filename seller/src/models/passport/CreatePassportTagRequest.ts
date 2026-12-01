import { exists, mapValues } from '../../runtime.ts';
export interface CreatePassportTagRequest {
  tagUid: string;
  locked?: boolean;
  written?: boolean;
}

export function CreatePassportTagRequestFromJSON(json: any): CreatePassportTagRequest {
  return CreatePassportTagRequestFromJSONTyped(json, false);
}

export function CreatePassportTagRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportTagRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tagUid': json['tagUid'],
    'locked': !exists(json, 'locked') ? undefined : json['locked'],
    'written': !exists(json, 'written') ? undefined : json['written'],
  };
}

export function CreatePassportTagRequestToJSON(value?: CreatePassportTagRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tagUid': value.tagUid,
    'locked': value.locked,
    'written': value.written,
  };
}

