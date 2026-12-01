import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketP2pOffersItem,
  ListVaultMarketP2pOffersItemFromJSON,
  ListVaultMarketP2pOffersItemFromJSONTyped,
  ListVaultMarketP2pOffersItemToJSON,
} from './ListVaultMarketP2pOffersItem.ts';

export interface ListVaultMarketP2pUnitsItem {
  vaultItemId: string;
  bookKey?: string | null;
  name?: string | null;
  imageUrl?: string | null;
  eligible: boolean;
  reason?: string | null;
  offers: Array<ListVaultMarketP2pOffersItem>;
  loanId?: string | null;
  loanStatus?: string | null;
}

export function ListVaultMarketP2pUnitsItemFromJSON(json: any): ListVaultMarketP2pUnitsItem {
  return ListVaultMarketP2pUnitsItemFromJSONTyped(json, false);
}

export function ListVaultMarketP2pUnitsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketP2pUnitsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'eligible': json['eligible'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'offers': ((json['offers'] as Array<any>).map(ListVaultMarketP2pOffersItemFromJSON)),
    'loanId': !exists(json, 'loanId') ? undefined : json['loanId'],
    'loanStatus': !exists(json, 'loanStatus') ? undefined : json['loanStatus'],
  };
}

export function ListVaultMarketP2pUnitsItemToJSON(value?: ListVaultMarketP2pUnitsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'bookKey': value.bookKey,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'eligible': value.eligible,
    'reason': value.reason,
    'offers': ((value.offers as Array<any>).map(ListVaultMarketP2pOffersItemToJSON)),
    'loanId': value.loanId,
    'loanStatus': value.loanStatus,
  };
}

