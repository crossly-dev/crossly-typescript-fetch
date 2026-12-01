import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketP2pOffersItem {
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  id: string;
  bookKey?: string | null;
  vaultItemId?: string | null;
  kind: ListVaultMarketP2pOffersItemKindEnum;
  principalCents: number;
  aprBps: number;
  dailyInterestCents: number;
  maxLoans: number;
  loansTaken: number;
  loansLeft: number;
  status: string;
  closeReason?: string | null;
  note?: string | null;
  expiresAt?: string | null;
  createdAt: string;
  mine: boolean;
}

export enum ListVaultMarketP2pOffersItemKindEnum {
  Item = 'item',
  Unit = 'unit'
}

export function ListVaultMarketP2pOffersItemFromJSON(json: any): ListVaultMarketP2pOffersItem {
  return ListVaultMarketP2pOffersItemFromJSONTyped(json, false);
}

export function ListVaultMarketP2pOffersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketP2pOffersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'id': json['id'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'vaultItemId': !exists(json, 'vaultItemId') ? undefined : json['vaultItemId'],
    'kind': json['kind'],
    'principalCents': json['principalCents'],
    'aprBps': json['aprBps'],
    'dailyInterestCents': json['dailyInterestCents'],
    'maxLoans': json['maxLoans'],
    'loansTaken': json['loansTaken'],
    'loansLeft': json['loansLeft'],
    'status': json['status'],
    'closeReason': !exists(json, 'closeReason') ? undefined : json['closeReason'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'createdAt': json['createdAt'],
    'mine': json['mine'],
  };
}

export function ListVaultMarketP2pOffersItemToJSON(value?: ListVaultMarketP2pOffersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'id': value.id,
    'bookKey': value.bookKey,
    'vaultItemId': value.vaultItemId,
    'kind': value.kind,
    'principalCents': value.principalCents,
    'aprBps': value.aprBps,
    'dailyInterestCents': value.dailyInterestCents,
    'maxLoans': value.maxLoans,
    'loansTaken': value.loansTaken,
    'loansLeft': value.loansLeft,
    'status': value.status,
    'closeReason': value.closeReason,
    'note': value.note,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
    'mine': value.mine,
  };
}

