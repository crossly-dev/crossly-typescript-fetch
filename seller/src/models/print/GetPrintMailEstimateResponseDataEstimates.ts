import { exists, mapValues } from '../../runtime.ts';
export interface GetPrintMailEstimateResponseDataEstimates {
  pieces: number;
  perPieceCents?: number | null;
  totalCents?: number | null;
  basis: string;
  providerQuote: boolean;
  formatId: string;
  formatLabel: string;
}

export function GetPrintMailEstimateResponseDataEstimatesFromJSON(json: any): GetPrintMailEstimateResponseDataEstimates {
  return GetPrintMailEstimateResponseDataEstimatesFromJSONTyped(json, false);
}

export function GetPrintMailEstimateResponseDataEstimatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPrintMailEstimateResponseDataEstimates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pieces': json['pieces'],
    'perPieceCents': !exists(json, 'perPieceCents') ? undefined : json['perPieceCents'],
    'totalCents': !exists(json, 'totalCents') ? undefined : json['totalCents'],
    'basis': json['basis'],
    'providerQuote': json['providerQuote'],
    'formatId': json['formatId'],
    'formatLabel': json['formatLabel'],
  };
}

export function GetPrintMailEstimateResponseDataEstimatesToJSON(value?: GetPrintMailEstimateResponseDataEstimates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pieces': value.pieces,
    'perPieceCents': value.perPieceCents,
    'totalCents': value.totalCents,
    'basis': value.basis,
    'providerQuote': value.providerQuote,
    'formatId': value.formatId,
    'formatLabel': value.formatLabel,
  };
}

