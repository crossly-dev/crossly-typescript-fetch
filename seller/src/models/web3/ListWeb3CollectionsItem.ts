import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3CollectionsItem {
  chain: string;
  contract: string;
  name?: string | null;
  imageUrl?: string | null;
  floorWei?: string | null;
  listed: number;
  volumeWei: string;
  sales: number;
}

export function ListWeb3CollectionsItemFromJSON(json: any): ListWeb3CollectionsItem {
  return ListWeb3CollectionsItemFromJSONTyped(json, false);
}

export function ListWeb3CollectionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3CollectionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'floorWei': !exists(json, 'floorWei') ? undefined : json['floorWei'],
    'listed': json['listed'],
    'volumeWei': json['volumeWei'],
    'sales': json['sales'],
  };
}

export function ListWeb3CollectionsItemToJSON(value?: ListWeb3CollectionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'floorWei': value.floorWei,
    'listed': value.listed,
    'volumeWei': value.volumeWei,
    'sales': value.sales,
  };
}

