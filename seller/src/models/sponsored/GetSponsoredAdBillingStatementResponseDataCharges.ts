import { exists, mapValues } from '../../runtime.ts';
export interface GetSponsoredAdBillingStatementResponseDataCharges {
  cashCents: number;
  creditCents: number;
  cbxCents: number;
  writtenOffCents: number;
}

export function GetSponsoredAdBillingStatementResponseDataChargesFromJSON(json: any): GetSponsoredAdBillingStatementResponseDataCharges {
  return GetSponsoredAdBillingStatementResponseDataChargesFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingStatementResponseDataChargesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingStatementResponseDataCharges {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cashCents': json['cashCents'],
    'creditCents': json['creditCents'],
    'cbxCents': json['cbxCents'],
    'writtenOffCents': json['writtenOffCents'],
  };
}

export function GetSponsoredAdBillingStatementResponseDataChargesToJSON(value?: GetSponsoredAdBillingStatementResponseDataCharges | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cashCents': value.cashCents,
    'creditCents': value.creditCents,
    'cbxCents': value.cbxCents,
    'writtenOffCents': value.writtenOffCents,
  };
}

