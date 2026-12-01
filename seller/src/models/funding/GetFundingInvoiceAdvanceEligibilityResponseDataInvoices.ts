import { exists, mapValues } from '../../runtime.ts';
export interface GetFundingInvoiceAdvanceEligibilityResponseDataInvoices {
  invoiceId: string;
  invoiceNumber: string;
  buyerUserId?: string | null;
  balanceDueCents: number;
  dueAt?: string | null;
  /**
   * What this invoice could advance at the rate, before the line's headroom.
   */
  potentialCents: number;
  /**
   * What the line can advance on it now (0 when not eligible).
   */
  advanceCents: number;
  reason: GetFundingInvoiceAdvanceEligibilityResponseDataInvoicesReasonEnum;
}

export enum GetFundingInvoiceAdvanceEligibilityResponseDataInvoicesReasonEnum {
  Eligible = 'eligible',
  Overdue = 'overdue',
  NoLine = 'no_line',
  LineUnavailable = 'line_unavailable',
  OverHeadroom = 'over_headroom'
}

export function GetFundingInvoiceAdvanceEligibilityResponseDataInvoicesFromJSON(json: any): GetFundingInvoiceAdvanceEligibilityResponseDataInvoices {
  return GetFundingInvoiceAdvanceEligibilityResponseDataInvoicesFromJSONTyped(json, false);
}

export function GetFundingInvoiceAdvanceEligibilityResponseDataInvoicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingInvoiceAdvanceEligibilityResponseDataInvoices {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'invoiceId': json['invoiceId'],
    'invoiceNumber': json['invoiceNumber'],
    'buyerUserId': !exists(json, 'buyerUserId') ? undefined : json['buyerUserId'],
    'balanceDueCents': json['balanceDueCents'],
    'dueAt': !exists(json, 'dueAt') ? undefined : json['dueAt'],
    'potentialCents': json['potentialCents'],
    'advanceCents': json['advanceCents'],
    'reason': json['reason'],
  };
}

export function GetFundingInvoiceAdvanceEligibilityResponseDataInvoicesToJSON(value?: GetFundingInvoiceAdvanceEligibilityResponseDataInvoices | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'invoiceId': value.invoiceId,
    'invoiceNumber': value.invoiceNumber,
    'buyerUserId': value.buyerUserId,
    'balanceDueCents': value.balanceDueCents,
    'dueAt': value.dueAt,
    'potentialCents': value.potentialCents,
    'advanceCents': value.advanceCents,
    'reason': value.reason,
  };
}

