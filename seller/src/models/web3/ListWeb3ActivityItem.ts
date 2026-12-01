import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3ActivityItem {
  chain: string;
  contract: string;
  tokenId?: string | null;
  event: ListWeb3ActivityItemEventEnum;
  marketplace: string;
  fromAddress?: string | null;
  toAddress?: string | null;
  priceWei?: string | null;
  currency?: string | null;
  txHash?: string | null;
  occurredAt: Date;
}

export enum ListWeb3ActivityItemEventEnum {
  Sale = 'sale',
  Listing = 'listing',
  Offer = 'offer',
  Cancel = 'cancel'
}

export function ListWeb3ActivityItemFromJSON(json: any): ListWeb3ActivityItem {
  return ListWeb3ActivityItemFromJSONTyped(json, false);
}

export function ListWeb3ActivityItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3ActivityItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': !exists(json, 'tokenId') ? undefined : json['tokenId'],
    'event': json['event'],
    'marketplace': json['marketplace'],
    'fromAddress': !exists(json, 'fromAddress') ? undefined : json['fromAddress'],
    'toAddress': !exists(json, 'toAddress') ? undefined : json['toAddress'],
    'priceWei': !exists(json, 'priceWei') ? undefined : json['priceWei'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'txHash': !exists(json, 'txHash') ? undefined : json['txHash'],
    'occurredAt': (new Date(json['occurredAt'])),
  };
}

export function ListWeb3ActivityItemToJSON(value?: ListWeb3ActivityItem | null): any {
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
    'event': value.event,
    'marketplace': value.marketplace,
    'fromAddress': value.fromAddress,
    'toAddress': value.toAddress,
    'priceWei': value.priceWei,
    'currency': value.currency,
    'txHash': value.txHash,
    'occurredAt': (value.occurredAt.toISOString()),
  };
}

