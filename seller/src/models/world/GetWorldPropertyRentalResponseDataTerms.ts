import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPropertyRentalResponseDataTerms {
  length: string;
  notice: string;
  graceDays: number;
  refundsPaidWeeks: boolean;
}

export function GetWorldPropertyRentalResponseDataTermsFromJSON(json: any): GetWorldPropertyRentalResponseDataTerms {
  return GetWorldPropertyRentalResponseDataTermsFromJSONTyped(json, false);
}

export function GetWorldPropertyRentalResponseDataTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyRentalResponseDataTerms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'length': json['length'],
    'notice': json['notice'],
    'graceDays': json['graceDays'],
    'refundsPaidWeeks': json['refundsPaidWeeks'],
  };
}

export function GetWorldPropertyRentalResponseDataTermsToJSON(value?: GetWorldPropertyRentalResponseDataTerms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'length': value.length,
    'notice': value.notice,
    'graceDays': value.graceDays,
    'refundsPaidWeeks': value.refundsPaidWeeks,
  };
}

