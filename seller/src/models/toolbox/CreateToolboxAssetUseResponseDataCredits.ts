import { exists, mapValues } from '../../runtime.ts';
export interface CreateToolboxAssetUseResponseDataCredits {
  assetId: string;
  versionNumber?: number | null;
  authorUserId: string;
  name: string;
  priceCents: number;
}

export function CreateToolboxAssetUseResponseDataCreditsFromJSON(json: any): CreateToolboxAssetUseResponseDataCredits {
  return CreateToolboxAssetUseResponseDataCreditsFromJSONTyped(json, false);
}

export function CreateToolboxAssetUseResponseDataCreditsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetUseResponseDataCredits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'assetId': json['assetId'],
    'versionNumber': !exists(json, 'versionNumber') ? undefined : json['versionNumber'],
    'authorUserId': json['authorUserId'],
    'name': json['name'],
    'priceCents': json['priceCents'],
  };
}

export function CreateToolboxAssetUseResponseDataCreditsToJSON(value?: CreateToolboxAssetUseResponseDataCredits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'assetId': value.assetId,
    'versionNumber': value.versionNumber,
    'authorUserId': value.authorUserId,
    'name': value.name,
    'priceCents': value.priceCents,
  };
}

