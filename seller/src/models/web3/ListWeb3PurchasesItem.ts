import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3PurchasesItem {
  chain: string;
  contract: string;
  tokenId: string;
  name?: string | null;
  collectionName?: string | null;
  /**
   * Our CDN copy only.
   */
  imageUrl?: string | null;
  priceWei?: string | null;
  priceUsd?: number | null;
  marketplace: string;
  boughtAt: string;
  txHash?: string | null;
  /**
   * Still in one of the user's linked wallets.
   */
  held: boolean;
}

export function ListWeb3PurchasesItemFromJSON(json: any): ListWeb3PurchasesItem {
  return ListWeb3PurchasesItemFromJSONTyped(json, false);
}

export function ListWeb3PurchasesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3PurchasesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'priceWei': !exists(json, 'priceWei') ? undefined : json['priceWei'],
    'priceUsd': !exists(json, 'priceUsd') ? undefined : json['priceUsd'],
    'marketplace': json['marketplace'],
    'boughtAt': json['boughtAt'],
    'txHash': !exists(json, 'txHash') ? undefined : json['txHash'],
    'held': json['held'],
  };
}

export function ListWeb3PurchasesItemToJSON(value?: ListWeb3PurchasesItem | null): any {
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
    'name': value.name,
    'collectionName': value.collectionName,
    'imageUrl': value.imageUrl,
    'priceWei': value.priceWei,
    'priceUsd': value.priceUsd,
    'marketplace': value.marketplace,
    'boughtAt': value.boughtAt,
    'txHash': value.txHash,
    'held': value.held,
  };
}

