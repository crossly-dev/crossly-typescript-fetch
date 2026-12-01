import { exists, mapValues } from '../../runtime.ts';
export interface GetTaxSalesTaxResponseNotCollected {
  country?: string | null;
  state?: string | null;
  jurisdiction?: string | null;
  reason?: GetTaxSalesTaxResponseNotCollectedReasonEnum;
  mayOwe: boolean;
  saleCount: number;
  grossCents: number;
  shippingCents: number;
  firstSaleAt: string;
  lastSaleAt: string;
}

export enum GetTaxSalesTaxResponseNotCollectedReasonEnum {
  Unavailable = 'unavailable',
  NotRegistered = 'not_registered',
  Exempt = 'exempt',
  NotTaxable = 'not_taxable',
  CrossBorder = 'cross_border'
}

export function GetTaxSalesTaxResponseNotCollectedFromJSON(json: any): GetTaxSalesTaxResponseNotCollected {
  return GetTaxSalesTaxResponseNotCollectedFromJSONTyped(json, false);
}

export function GetTaxSalesTaxResponseNotCollectedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxSalesTaxResponseNotCollected {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'country': !exists(json, 'country') ? undefined : json['country'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'jurisdiction': !exists(json, 'jurisdiction') ? undefined : json['jurisdiction'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'mayOwe': json['mayOwe'],
    'saleCount': json['saleCount'],
    'grossCents': json['grossCents'],
    'shippingCents': json['shippingCents'],
    'firstSaleAt': json['firstSaleAt'],
    'lastSaleAt': json['lastSaleAt'],
  };
}

export function GetTaxSalesTaxResponseNotCollectedToJSON(value?: GetTaxSalesTaxResponseNotCollected | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'country': value.country,
    'state': value.state,
    'jurisdiction': value.jurisdiction,
    'reason': value.reason,
    'mayOwe': value.mayOwe,
    'saleCount': value.saleCount,
    'grossCents': value.grossCents,
    'shippingCents': value.shippingCents,
    'firstSaleAt': value.firstSaleAt,
    'lastSaleAt': value.lastSaleAt,
  };
}

