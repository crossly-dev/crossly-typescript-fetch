import { exists, mapValues } from '../../runtime.ts';
export interface GetFundingInvoiceAdvanceEligibilityResponseDataLine {
  status: string;
  availableCents: number;
}

export function GetFundingInvoiceAdvanceEligibilityResponseDataLineFromJSON(json: any): GetFundingInvoiceAdvanceEligibilityResponseDataLine {
  return GetFundingInvoiceAdvanceEligibilityResponseDataLineFromJSONTyped(json, false);
}

export function GetFundingInvoiceAdvanceEligibilityResponseDataLineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingInvoiceAdvanceEligibilityResponseDataLine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'availableCents': json['availableCents'],
  };
}

export function GetFundingInvoiceAdvanceEligibilityResponseDataLineToJSON(value?: GetFundingInvoiceAdvanceEligibilityResponseDataLine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'availableCents': value.availableCents,
  };
}

