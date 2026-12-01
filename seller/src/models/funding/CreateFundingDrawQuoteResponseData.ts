import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingDrawQuoteResponseData {
  amountCents: number;
  aprBps: number;
  termDays: number;
  /**
   * Simple interest for the full term at the line's APR, rounded to the cent.
   */
  estFeeCents: number;
  totalRepayCents: number;
  dueAt: string;
  availableCents: number;
  lineStatus: string;
}

export function CreateFundingDrawQuoteResponseDataFromJSON(json: any): CreateFundingDrawQuoteResponseData {
  return CreateFundingDrawQuoteResponseDataFromJSONTyped(json, false);
}

export function CreateFundingDrawQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'aprBps': json['aprBps'],
    'termDays': json['termDays'],
    'estFeeCents': json['estFeeCents'],
    'totalRepayCents': json['totalRepayCents'],
    'dueAt': json['dueAt'],
    'availableCents': json['availableCents'],
    'lineStatus': json['lineStatus'],
  };
}

export function CreateFundingDrawQuoteResponseDataToJSON(value?: CreateFundingDrawQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'aprBps': value.aprBps,
    'termDays': value.termDays,
    'estFeeCents': value.estFeeCents,
    'totalRepayCents': value.totalRepayCents,
    'dueAt': value.dueAt,
    'availableCents': value.availableCents,
    'lineStatus': value.lineStatus,
  };
}

