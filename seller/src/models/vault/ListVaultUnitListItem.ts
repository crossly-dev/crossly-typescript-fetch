import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultUnitListItem {
  receiptNo?: string | null;
  bookKey: string;
  shelfLocation?: string | null;
  insuredValueCents?: number | null;
  status: string;
  unitStatus: string;
  pledged: boolean;
  onLoan: boolean;
  hashedHolder: string;
}

export function ListVaultUnitListItemFromJSON(json: any): ListVaultUnitListItem {
  return ListVaultUnitListItemFromJSONTyped(json, false);
}

export function ListVaultUnitListItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultUnitListItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'receiptNo': !exists(json, 'receiptNo') ? undefined : json['receiptNo'],
    'bookKey': json['bookKey'],
    'shelfLocation': !exists(json, 'shelfLocation') ? undefined : json['shelfLocation'],
    'insuredValueCents': !exists(json, 'insuredValueCents') ? undefined : json['insuredValueCents'],
    'status': json['status'],
    'unitStatus': json['unitStatus'],
    'pledged': json['pledged'],
    'onLoan': json['onLoan'],
    'hashedHolder': json['hashedHolder'],
  };
}

export function ListVaultUnitListItemToJSON(value?: ListVaultUnitListItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'receiptNo': value.receiptNo,
    'bookKey': value.bookKey,
    'shelfLocation': value.shelfLocation,
    'insuredValueCents': value.insuredValueCents,
    'status': value.status,
    'unitStatus': value.unitStatus,
    'pledged': value.pledged,
    'onLoan': value.onLoan,
    'hashedHolder': value.hashedHolder,
  };
}

