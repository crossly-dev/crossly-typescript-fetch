import { exists, mapValues } from '../../runtime.ts';
export interface DeletePolicyPresetResponse {
  ok: boolean;
  reassignedListings: number;
  promotedId?: string | null;
}

export function DeletePolicyPresetResponseFromJSON(json: any): DeletePolicyPresetResponse {
  return DeletePolicyPresetResponseFromJSONTyped(json, false);
}

export function DeletePolicyPresetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeletePolicyPresetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'reassignedListings': json['reassignedListings'],
    'promotedId': !exists(json, 'promotedId') ? undefined : json['promotedId'],
  };
}

export function DeletePolicyPresetResponseToJSON(value?: DeletePolicyPresetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'reassignedListings': value.reassignedListings,
    'promotedId': value.promotedId,
  };
}

