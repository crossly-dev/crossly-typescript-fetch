import { exists, mapValues } from '../../runtime.ts';
export interface CreateLiveStreamNextLineupRequest {
  vaultItemId: string;
}

export function CreateLiveStreamNextLineupRequestFromJSON(json: any): CreateLiveStreamNextLineupRequest {
  return CreateLiveStreamNextLineupRequestFromJSONTyped(json, false);
}

export function CreateLiveStreamNextLineupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamNextLineupRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
  };
}

export function CreateLiveStreamNextLineupRequestToJSON(value?: CreateLiveStreamNextLineupRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
  };
}

