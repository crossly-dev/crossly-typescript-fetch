import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPositionUnitsItem {
  vaultItemId: string;
  title?: string | null;
  imageUrl?: string | null;
  status: string;
  storyUrl: string;
}

export function ListVaultMarketPositionUnitsItemFromJSON(json: any): ListVaultMarketPositionUnitsItem {
  return ListVaultMarketPositionUnitsItemFromJSONTyped(json, false);
}

export function ListVaultMarketPositionUnitsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPositionUnitsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'status': json['status'],
    'storyUrl': json['storyUrl'],
  };
}

export function ListVaultMarketPositionUnitsItemToJSON(value?: ListVaultMarketPositionUnitsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'status': value.status,
    'storyUrl': value.storyUrl,
  };
}

