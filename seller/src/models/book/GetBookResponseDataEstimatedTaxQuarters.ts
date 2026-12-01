import { exists, mapValues } from '../../runtime.ts';
export interface GetBookResponseDataEstimatedTaxQuarters {
  due: string;
  profitCents: number;
  suggestedPaymentCents: number;
}

export function GetBookResponseDataEstimatedTaxQuartersFromJSON(json: any): GetBookResponseDataEstimatedTaxQuarters {
  return GetBookResponseDataEstimatedTaxQuartersFromJSONTyped(json, false);
}

export function GetBookResponseDataEstimatedTaxQuartersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataEstimatedTaxQuarters {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'due': json['due'],
    'profitCents': json['profitCents'],
    'suggestedPaymentCents': json['suggestedPaymentCents'],
  };
}

export function GetBookResponseDataEstimatedTaxQuartersToJSON(value?: GetBookResponseDataEstimatedTaxQuarters | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'due': value.due,
    'profitCents': value.profitCents,
    'suggestedPaymentCents': value.suggestedPaymentCents,
  };
}

