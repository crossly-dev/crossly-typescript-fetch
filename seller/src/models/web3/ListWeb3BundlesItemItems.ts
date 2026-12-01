import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3BundlesItemItems {
  contract: string;
  tokenId: string;
  name?: string | null;
  imageUrl?: string | null;
  collectionName?: string | null;
}

export function ListWeb3BundlesItemItemsFromJSON(json: any): ListWeb3BundlesItemItems {
  return ListWeb3BundlesItemItemsFromJSONTyped(json, false);
}

export function ListWeb3BundlesItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3BundlesItemItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
  };
}

export function ListWeb3BundlesItemItemsToJSON(value?: ListWeb3BundlesItemItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contract': value.contract,
    'tokenId': value.tokenId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'collectionName': value.collectionName,
  };
}

