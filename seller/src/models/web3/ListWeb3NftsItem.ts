import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3TokenResponseTraits,
  GetWeb3TokenResponseTraitsFromJSON,
  GetWeb3TokenResponseTraitsFromJSONTyped,
  GetWeb3TokenResponseTraitsToJSON,
} from './GetWeb3TokenResponseTraits.ts';

export interface ListWeb3NftsItem {
  inventoryItemId: string;
  walletId?: string | null;
  chain: string;
  contract: string;
  tokenId: string;
  standard: string;
  balance: number;
  name?: string | null;
  collectionName?: string | null;
  collectionSlug?: string | null;
  imageUrl?: string | null;
  animationUrl?: string | null;
  traits: Array<GetWeb3TokenResponseTraits>;
  title: string;
  status: string;
  quantityAvailable: number;
  lastSeenAt: Date;
}

export function ListWeb3NftsItemFromJSON(json: any): ListWeb3NftsItem {
  return ListWeb3NftsItemFromJSONTyped(json, false);
}

export function ListWeb3NftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3NftsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'walletId': !exists(json, 'walletId') ? undefined : json['walletId'],
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'standard': json['standard'],
    'balance': json['balance'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
    'collectionSlug': !exists(json, 'collectionSlug') ? undefined : json['collectionSlug'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'animationUrl': !exists(json, 'animationUrl') ? undefined : json['animationUrl'],
    'traits': ((json['traits'] as Array<any>).map(GetWeb3TokenResponseTraitsFromJSON)),
    'title': json['title'],
    'status': json['status'],
    'quantityAvailable': json['quantityAvailable'],
    'lastSeenAt': (new Date(json['lastSeenAt'])),
  };
}

export function ListWeb3NftsItemToJSON(value?: ListWeb3NftsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'walletId': value.walletId,
    'chain': value.chain,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'standard': value.standard,
    'balance': value.balance,
    'name': value.name,
    'collectionName': value.collectionName,
    'collectionSlug': value.collectionSlug,
    'imageUrl': value.imageUrl,
    'animationUrl': value.animationUrl,
    'traits': ((value.traits as Array<any>).map(GetWeb3TokenResponseTraitsToJSON)),
    'title': value.title,
    'status': value.status,
    'quantityAvailable': value.quantityAvailable,
    'lastSeenAt': (value.lastSeenAt.toISOString()),
  };
}

