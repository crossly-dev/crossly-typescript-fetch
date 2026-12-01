import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingInvoiceAdvanceEligibilityResponseDataInvoices,
  GetFundingInvoiceAdvanceEligibilityResponseDataInvoicesFromJSON,
  GetFundingInvoiceAdvanceEligibilityResponseDataInvoicesFromJSONTyped,
  GetFundingInvoiceAdvanceEligibilityResponseDataInvoicesToJSON,
} from './GetFundingInvoiceAdvanceEligibilityResponseDataInvoices.ts';
import {
  GetFundingInvoiceAdvanceEligibilityResponseDataLine,
  GetFundingInvoiceAdvanceEligibilityResponseDataLineFromJSON,
  GetFundingInvoiceAdvanceEligibilityResponseDataLineFromJSONTyped,
  GetFundingInvoiceAdvanceEligibilityResponseDataLineToJSON,
} from './GetFundingInvoiceAdvanceEligibilityResponseDataLine.ts';

export interface GetFundingInvoiceAdvanceEligibilityResponseData {
  rateBps: number;
  line?: GetFundingInvoiceAdvanceEligibilityResponseDataLine | null;
  /**
   * The sum the line could advance across the open invoices now.
   */
  totalAdvanceCents: number;
  /**
   * The sum at the rate, ignoring the line (what a line with room would cover).
   */
  totalPotentialCents: number;
  invoices: Array<GetFundingInvoiceAdvanceEligibilityResponseDataInvoices>;
  /**
   * False: this is eligibility only; an advance cannot be drawn against an invoice yet.
   */
  drawsAvailable: boolean;
}

export function GetFundingInvoiceAdvanceEligibilityResponseDataFromJSON(json: any): GetFundingInvoiceAdvanceEligibilityResponseData {
  return GetFundingInvoiceAdvanceEligibilityResponseDataFromJSONTyped(json, false);
}

export function GetFundingInvoiceAdvanceEligibilityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingInvoiceAdvanceEligibilityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rateBps': json['rateBps'],
    'line': !exists(json, 'line') ? undefined : GetFundingInvoiceAdvanceEligibilityResponseDataLineFromJSON(json['line']),
    'totalAdvanceCents': json['totalAdvanceCents'],
    'totalPotentialCents': json['totalPotentialCents'],
    'invoices': ((json['invoices'] as Array<any>).map(GetFundingInvoiceAdvanceEligibilityResponseDataInvoicesFromJSON)),
    'drawsAvailable': json['drawsAvailable'],
  };
}

export function GetFundingInvoiceAdvanceEligibilityResponseDataToJSON(value?: GetFundingInvoiceAdvanceEligibilityResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rateBps': value.rateBps,
    'line': GetFundingInvoiceAdvanceEligibilityResponseDataLineToJSON(value.line),
    'totalAdvanceCents': value.totalAdvanceCents,
    'totalPotentialCents': value.totalPotentialCents,
    'invoices': ((value.invoices as Array<any>).map(GetFundingInvoiceAdvanceEligibilityResponseDataInvoicesToJSON)),
    'drawsAvailable': value.drawsAvailable,
  };
}

