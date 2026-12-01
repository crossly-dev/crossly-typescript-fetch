import { exists, mapValues } from '../../runtime.ts';
import {
  GetTaxSalesTaxResponseCrosslyCollectsIn,
  GetTaxSalesTaxResponseCrosslyCollectsInFromJSON,
  GetTaxSalesTaxResponseCrosslyCollectsInFromJSONTyped,
  GetTaxSalesTaxResponseCrosslyCollectsInToJSON,
} from './GetTaxSalesTaxResponseCrosslyCollectsIn.ts';
import {
  GetTaxSalesTaxResponseNotCollected,
  GetTaxSalesTaxResponseNotCollectedFromJSON,
  GetTaxSalesTaxResponseNotCollectedFromJSONTyped,
  GetTaxSalesTaxResponseNotCollectedToJSON,
} from './GetTaxSalesTaxResponseNotCollected.ts';
import {
  GetTaxSalesTaxResponseTotals,
  GetTaxSalesTaxResponseTotalsFromJSON,
  GetTaxSalesTaxResponseTotalsFromJSONTyped,
  GetTaxSalesTaxResponseTotalsToJSON,
} from './GetTaxSalesTaxResponseTotals.ts';

export interface GetTaxSalesTaxResponse {
  from: string;
  to: string;
  notCollected: Array<GetTaxSalesTaxResponseNotCollected>;
  totals: GetTaxSalesTaxResponseTotals;
  crosslyCollectsIn: GetTaxSalesTaxResponseCrosslyCollectsIn;
  helpPath: string;
}

export function GetTaxSalesTaxResponseFromJSON(json: any): GetTaxSalesTaxResponse {
  return GetTaxSalesTaxResponseFromJSONTyped(json, false);
}

export function GetTaxSalesTaxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxSalesTaxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'to': json['to'],
    'notCollected': ((json['notCollected'] as Array<any>).map(GetTaxSalesTaxResponseNotCollectedFromJSON)),
    'totals': GetTaxSalesTaxResponseTotalsFromJSON(json['totals']),
    'crosslyCollectsIn': GetTaxSalesTaxResponseCrosslyCollectsInFromJSON(json['crosslyCollectsIn']),
    'helpPath': json['helpPath'],
  };
}

export function GetTaxSalesTaxResponseToJSON(value?: GetTaxSalesTaxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'to': value.to,
    'notCollected': ((value.notCollected as Array<any>).map(GetTaxSalesTaxResponseNotCollectedToJSON)),
    'totals': GetTaxSalesTaxResponseTotalsToJSON(value.totals),
    'crosslyCollectsIn': GetTaxSalesTaxResponseCrosslyCollectsInToJSON(value.crosslyCollectsIn),
    'helpPath': value.helpPath,
  };
}

