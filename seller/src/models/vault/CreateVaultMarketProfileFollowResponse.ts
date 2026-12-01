import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketProfileFollowResponse {
  following: boolean;
  followers: number;
}

export function CreateVaultMarketProfileFollowResponseFromJSON(json: any): CreateVaultMarketProfileFollowResponse {
  return CreateVaultMarketProfileFollowResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketProfileFollowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProfileFollowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'following': json['following'],
    'followers': json['followers'],
  };
}

export function CreateVaultMarketProfileFollowResponseToJSON(value?: CreateVaultMarketProfileFollowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'following': value.following,
    'followers': value.followers,
  };
}

