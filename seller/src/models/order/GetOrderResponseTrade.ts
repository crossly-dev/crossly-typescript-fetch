import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderResponseTrade {
  invoiceId: string;
  invoiceNumber: string;
  invoiceStatus: GetOrderResponseTradeInvoiceStatusEnum;
  /**
   * Net days on the invoice; null = due on receipt.
   */
  netDays?: number | null;
  dueAt?: string | null;
  totalCents: number;
  amountPaidCents: number;
  balanceCents: number;
}

export enum GetOrderResponseTradeInvoiceStatusEnum {
  Partial = 'partial',
  Open = 'open',
  Void = 'void',
  Paid = 'paid',
  Overdue = 'overdue'
}

export function GetOrderResponseTradeFromJSON(json: any): GetOrderResponseTrade {
  return GetOrderResponseTradeFromJSONTyped(json, false);
}

export function GetOrderResponseTradeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderResponseTrade {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'invoiceId': json['invoiceId'],
    'invoiceNumber': json['invoiceNumber'],
    'invoiceStatus': json['invoiceStatus'],
    'netDays': !exists(json, 'netDays') ? undefined : json['netDays'],
    'dueAt': !exists(json, 'dueAt') ? undefined : json['dueAt'],
    'totalCents': json['totalCents'],
    'amountPaidCents': json['amountPaidCents'],
    'balanceCents': json['balanceCents'],
  };
}

export function GetOrderResponseTradeToJSON(value?: GetOrderResponseTrade | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'invoiceId': value.invoiceId,
    'invoiceNumber': value.invoiceNumber,
    'invoiceStatus': value.invoiceStatus,
    'netDays': value.netDays,
    'dueAt': value.dueAt,
    'totalCents': value.totalCents,
    'amountPaidCents': value.amountPaidCents,
    'balanceCents': value.balanceCents,
  };
}

