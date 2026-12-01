import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialStreetInviteRequest {
  shopSlug: string;
}

export function CreateSpatialStreetInviteRequestFromJSON(json: any): CreateSpatialStreetInviteRequest {
  return CreateSpatialStreetInviteRequestFromJSONTyped(json, false);
}

export function CreateSpatialStreetInviteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetInviteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shopSlug': json['shopSlug'],
  };
}

export function CreateSpatialStreetInviteRequestToJSON(value?: CreateSpatialStreetInviteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shopSlug': value.shopSlug,
  };
}

