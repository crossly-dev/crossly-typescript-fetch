import { exists, mapValues } from '../../runtime.ts';
export interface CreatePrintMailJobResponseDataEstimate {
  pieces: number;
  perPieceCents?: number | null;
  totalCents?: number | null;
  basis: string;
  providerQuote: boolean;
}

export function CreatePrintMailJobResponseDataEstimateFromJSON(json: any): CreatePrintMailJobResponseDataEstimate {
  return CreatePrintMailJobResponseDataEstimateFromJSONTyped(json, false);
}

export function CreatePrintMailJobResponseDataEstimateFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailJobResponseDataEstimate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pieces': json['pieces'],
    'perPieceCents': !exists(json, 'perPieceCents') ? undefined : json['perPieceCents'],
    'totalCents': !exists(json, 'totalCents') ? undefined : json['totalCents'],
    'basis': json['basis'],
    'providerQuote': json['providerQuote'],
  };
}

export function CreatePrintMailJobResponseDataEstimateToJSON(value?: CreatePrintMailJobResponseDataEstimate | null): any {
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
  };
}

