import { exists, mapValues } from '../../runtime.ts';
export interface UpdateNetworkPoolRequest {
  shareEnabled?: boolean;
  followEnabled?: boolean;
  likeEnabled?: boolean;
  platforms?: Array<string>;
}

export function UpdateNetworkPoolRequestFromJSON(json: any): UpdateNetworkPoolRequest {
  return UpdateNetworkPoolRequestFromJSONTyped(json, false);
}

export function UpdateNetworkPoolRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateNetworkPoolRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shareEnabled': !exists(json, 'shareEnabled') ? undefined : json['shareEnabled'],
    'followEnabled': !exists(json, 'followEnabled') ? undefined : json['followEnabled'],
    'likeEnabled': !exists(json, 'likeEnabled') ? undefined : json['likeEnabled'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
  };
}

export function UpdateNetworkPoolRequestToJSON(value?: UpdateNetworkPoolRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shareEnabled': value.shareEnabled,
    'followEnabled': value.followEnabled,
    'likeEnabled': value.likeEnabled,
    'platforms': value.platforms,
  };
}

