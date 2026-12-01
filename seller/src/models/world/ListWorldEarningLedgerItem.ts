import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldEarningLedgerItem {
  id: string;
  source: string;
  entryKind: string;
  experienceId?: string | null;
  orderRef?: string | null;
  productRef?: string | null;
  productName?: string | null;
  grossCents?: number | null;
  netCents?: number | null;
  shareBps?: number | null;
  amountCents: number;
  state: ListWorldEarningLedgerItemStateEnum;
  maturesAt: string;
  termsVersion: number;
  createdAt: string;
}

export enum ListWorldEarningLedgerItemStateEnum {
  Available = 'available',
  Pending = 'pending',
  Paid = 'paid',
  Held = 'held'
}

export function ListWorldEarningLedgerItemFromJSON(json: any): ListWorldEarningLedgerItem {
  return ListWorldEarningLedgerItemFromJSONTyped(json, false);
}

export function ListWorldEarningLedgerItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldEarningLedgerItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'source': json['source'],
    'entryKind': json['entryKind'],
    'experienceId': !exists(json, 'experienceId') ? undefined : json['experienceId'],
    'orderRef': !exists(json, 'orderRef') ? undefined : json['orderRef'],
    'productRef': !exists(json, 'productRef') ? undefined : json['productRef'],
    'productName': !exists(json, 'productName') ? undefined : json['productName'],
    'grossCents': !exists(json, 'grossCents') ? undefined : json['grossCents'],
    'netCents': !exists(json, 'netCents') ? undefined : json['netCents'],
    'shareBps': !exists(json, 'shareBps') ? undefined : json['shareBps'],
    'amountCents': json['amountCents'],
    'state': json['state'],
    'maturesAt': json['maturesAt'],
    'termsVersion': json['termsVersion'],
    'createdAt': json['createdAt'],
  };
}

export function ListWorldEarningLedgerItemToJSON(value?: ListWorldEarningLedgerItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'source': value.source,
    'entryKind': value.entryKind,
    'experienceId': value.experienceId,
    'orderRef': value.orderRef,
    'productRef': value.productRef,
    'productName': value.productName,
    'grossCents': value.grossCents,
    'netCents': value.netCents,
    'shareBps': value.shareBps,
    'amountCents': value.amountCents,
    'state': value.state,
    'maturesAt': value.maturesAt,
    'termsVersion': value.termsVersion,
    'createdAt': value.createdAt,
  };
}

