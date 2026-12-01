import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAvatarNftBadgeResponseBadge {
  chain: string;
  contract: string;
  tokenId: string;
  image: string;
}

export function GetWorldAvatarNftBadgeResponseBadgeFromJSON(json: any): GetWorldAvatarNftBadgeResponseBadge {
  return GetWorldAvatarNftBadgeResponseBadgeFromJSONTyped(json, false);
}

export function GetWorldAvatarNftBadgeResponseBadgeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarNftBadgeResponseBadge {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'image': json['image'],
  };
}

export function GetWorldAvatarNftBadgeResponseBadgeToJSON(value?: GetWorldAvatarNftBadgeResponseBadge | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'image': value.image,
  };
}

