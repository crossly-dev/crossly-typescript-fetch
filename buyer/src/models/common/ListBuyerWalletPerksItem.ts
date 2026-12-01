import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerWalletPerksItem {
  kind: ListBuyerWalletPerksItemKindEnum;
  sellerUserId: string;
  storefrontId?: string | null;
  chain: string;
  contract: string;
  collectionName?: string | null;
  percentOffBps: number;
}

export enum ListBuyerWalletPerksItemKindEnum {
  Deal = 'deal',
  CollectionPerk = 'collection_perk'
}

export function ListBuyerWalletPerksItemFromJSON(json: any): ListBuyerWalletPerksItem {
  return ListBuyerWalletPerksItemFromJSONTyped(json, false);
}

export function ListBuyerWalletPerksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWalletPerksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'sellerUserId': json['sellerUserId'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'chain': json['chain'],
    'contract': json['contract'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
    'percentOffBps': json['percentOffBps'],
  };
}

export function ListBuyerWalletPerksItemToJSON(value?: ListBuyerWalletPerksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'sellerUserId': value.sellerUserId,
    'storefrontId': value.storefrontId,
    'chain': value.chain,
    'contract': value.contract,
    'collectionName': value.collectionName,
    'percentOffBps': value.percentOffBps,
  };
}

