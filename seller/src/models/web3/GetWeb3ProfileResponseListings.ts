import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3ProfileResponseListings {
  orderHash: string;
  chain: string;
  kind: GetWeb3ProfileResponseListingsKindEnum;
  contract: string;
  tokenId?: string | null;
  priceWei: string;
  currency: string;
  itemName?: string | null;
  itemImage?: string | null;
  collectionName?: string | null;
  endTime: Date;
}

export enum GetWeb3ProfileResponseListingsKindEnum {
  Listing = 'listing',
  Bundle = 'bundle',
  Offer = 'offer',
  PrivateListing = 'private_listing',
  CollectionOffer = 'collection_offer',
  TraitOffer = 'trait_offer'
}

export function GetWeb3ProfileResponseListingsFromJSON(json: any): GetWeb3ProfileResponseListings {
  return GetWeb3ProfileResponseListingsFromJSONTyped(json, false);
}

export function GetWeb3ProfileResponseListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3ProfileResponseListings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderHash': json['orderHash'],
    'chain': json['chain'],
    'kind': json['kind'],
    'contract': json['contract'],
    'tokenId': !exists(json, 'tokenId') ? undefined : json['tokenId'],
    'priceWei': json['priceWei'],
    'currency': json['currency'],
    'itemName': !exists(json, 'itemName') ? undefined : json['itemName'],
    'itemImage': !exists(json, 'itemImage') ? undefined : json['itemImage'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
    'endTime': (new Date(json['endTime'])),
  };
}

export function GetWeb3ProfileResponseListingsToJSON(value?: GetWeb3ProfileResponseListings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderHash': value.orderHash,
    'chain': value.chain,
    'kind': value.kind,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'priceWei': value.priceWei,
    'currency': value.currency,
    'itemName': value.itemName,
    'itemImage': value.itemImage,
    'collectionName': value.collectionName,
    'endTime': (value.endTime.toISOString()),
  };
}

