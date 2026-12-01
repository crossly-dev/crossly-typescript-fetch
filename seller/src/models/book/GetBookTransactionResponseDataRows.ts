import { exists, mapValues } from '../../runtime.ts';
export interface GetBookTransactionResponseDataRows {
  id: string;
  /**
   * The day this entry is booked on (the method's recognition date).
   */
  date: string;
  /**
   * The day the sale happened (local), whatever the method.
   */
  saleDate: string;
  entry: GetBookTransactionResponseDataRowsEntryEnum;
  platform: string;
  orderId?: string | null;
  title?: string | null;
  status: GetBookTransactionResponseDataRowsStatusEnum;
  /**
   * True when the row carries money (completed or refunded).
   */
  money: boolean;
  grossCents: number;
  refundedCents: number;
  keptCents: number;
  feeCents: number;
  feeSource?: string | null;
  shippingCostCents: number;
  shippingChargedCents: number;
  cogsCents: number;
  /**
   * cost_of_goods was recorded (null means unknown, not 0).
   */
  cogsKnown: boolean;
  fullyRefunded: boolean;
  appShareCents: number;
  taxCollectedCents: number;
  currency: string;
  netCents: number;
  /**
   * The store it sold in; null/absent = the default store (books/stores.ts storeIdOfSale).
   */
  storeId?: string | null;
}

export enum GetBookTransactionResponseDataRowsEntryEnum {
  Sale = 'sale',
  Refund = 'refund'
}/**
*/
export enum GetBookTransactionResponseDataRowsStatusEnum {
  Pending = 'pending',
  Completed = 'completed',
  Cancelled = 'cancelled',
  Refunded = 'refunded'
}

export function GetBookTransactionResponseDataRowsFromJSON(json: any): GetBookTransactionResponseDataRows {
  return GetBookTransactionResponseDataRowsFromJSONTyped(json, false);
}

export function GetBookTransactionResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookTransactionResponseDataRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'date': json['date'],
    'saleDate': json['saleDate'],
    'entry': json['entry'],
    'platform': json['platform'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'status': json['status'],
    'money': json['money'],
    'grossCents': json['grossCents'],
    'refundedCents': json['refundedCents'],
    'keptCents': json['keptCents'],
    'feeCents': json['feeCents'],
    'feeSource': !exists(json, 'feeSource') ? undefined : json['feeSource'],
    'shippingCostCents': json['shippingCostCents'],
    'shippingChargedCents': json['shippingChargedCents'],
    'cogsCents': json['cogsCents'],
    'cogsKnown': json['cogsKnown'],
    'fullyRefunded': json['fullyRefunded'],
    'appShareCents': json['appShareCents'],
    'taxCollectedCents': json['taxCollectedCents'],
    'currency': json['currency'],
    'netCents': json['netCents'],
    'storeId': !exists(json, 'storeId') ? undefined : json['storeId'],
  };
}

export function GetBookTransactionResponseDataRowsToJSON(value?: GetBookTransactionResponseDataRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'date': value.date,
    'saleDate': value.saleDate,
    'entry': value.entry,
    'platform': value.platform,
    'orderId': value.orderId,
    'title': value.title,
    'status': value.status,
    'money': value.money,
    'grossCents': value.grossCents,
    'refundedCents': value.refundedCents,
    'keptCents': value.keptCents,
    'feeCents': value.feeCents,
    'feeSource': value.feeSource,
    'shippingCostCents': value.shippingCostCents,
    'shippingChargedCents': value.shippingChargedCents,
    'cogsCents': value.cogsCents,
    'cogsKnown': value.cogsKnown,
    'fullyRefunded': value.fullyRefunded,
    'appShareCents': value.appShareCents,
    'taxCollectedCents': value.taxCollectedCents,
    'currency': value.currency,
    'netCents': value.netCents,
    'storeId': value.storeId,
  };
}

