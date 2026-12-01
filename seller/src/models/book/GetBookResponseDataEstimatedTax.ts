import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookResponseDataEstimatedTaxQuarters,
  GetBookResponseDataEstimatedTaxQuartersFromJSON,
  GetBookResponseDataEstimatedTaxQuartersFromJSONTyped,
  GetBookResponseDataEstimatedTaxQuartersToJSON,
} from './GetBookResponseDataEstimatedTaxQuarters.ts';

export interface GetBookResponseDataEstimatedTax {
  seTaxCents: number;
  incomeTaxCents?: number | null;
  setAsideCents: number;
  quarters: Array<GetBookResponseDataEstimatedTaxQuarters>;
  disclaimer: string;
}

export function GetBookResponseDataEstimatedTaxFromJSON(json: any): GetBookResponseDataEstimatedTax {
  return GetBookResponseDataEstimatedTaxFromJSONTyped(json, false);
}

export function GetBookResponseDataEstimatedTaxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataEstimatedTax {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seTaxCents': json['seTaxCents'],
    'incomeTaxCents': !exists(json, 'incomeTaxCents') ? undefined : json['incomeTaxCents'],
    'setAsideCents': json['setAsideCents'],
    'quarters': ((json['quarters'] as Array<any>).map(GetBookResponseDataEstimatedTaxQuartersFromJSON)),
    'disclaimer': json['disclaimer'],
  };
}

export function GetBookResponseDataEstimatedTaxToJSON(value?: GetBookResponseDataEstimatedTax | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seTaxCents': value.seTaxCents,
    'incomeTaxCents': value.incomeTaxCents,
    'setAsideCents': value.setAsideCents,
    'quarters': ((value.quarters as Array<any>).map(GetBookResponseDataEstimatedTaxQuartersToJSON)),
    'disclaimer': value.disclaimer,
  };
}

