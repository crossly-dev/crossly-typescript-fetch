import { exists, mapValues } from '../../runtime.ts';
export interface ListDiscountHoldersItemHolder {
  chain: string;
  contract: string;
  collectionName?: string | null;
}

export function ListDiscountHoldersItemHolderFromJSON(json: any): ListDiscountHoldersItemHolder {
  return ListDiscountHoldersItemHolderFromJSONTyped(json, false);
}

export function ListDiscountHoldersItemHolderFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountHoldersItemHolder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
  };
}

export function ListDiscountHoldersItemHolderToJSON(value?: ListDiscountHoldersItemHolder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'collectionName': value.collectionName,
  };
}

