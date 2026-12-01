import { exists, mapValues } from '../../runtime.ts';
import {
  ListTaxCrosslyCollectsItem,
  ListTaxCrosslyCollectsItemFromJSON,
  ListTaxCrosslyCollectsItemFromJSONTyped,
  ListTaxCrosslyCollectsItemToJSON,
} from './ListTaxCrosslyCollectsItem.ts';

export interface GetTaxSalesTaxResponseCrosslyCollectsIn {
  jurisdictions: Array<string>;
  registrations: Array<ListTaxCrosslyCollectsItem>;
  refreshedAt?: string | null;
}

export function GetTaxSalesTaxResponseCrosslyCollectsInFromJSON(json: any): GetTaxSalesTaxResponseCrosslyCollectsIn {
  return GetTaxSalesTaxResponseCrosslyCollectsInFromJSONTyped(json, false);
}

export function GetTaxSalesTaxResponseCrosslyCollectsInFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxSalesTaxResponseCrosslyCollectsIn {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'jurisdictions': json['jurisdictions'],
    'registrations': ((json['registrations'] as Array<any>).map(ListTaxCrosslyCollectsItemFromJSON)),
    'refreshedAt': !exists(json, 'refreshedAt') ? undefined : json['refreshedAt'],
  };
}

export function GetTaxSalesTaxResponseCrosslyCollectsInToJSON(value?: GetTaxSalesTaxResponseCrosslyCollectsIn | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'jurisdictions': value.jurisdictions,
    'registrations': ((value.registrations as Array<any>).map(ListTaxCrosslyCollectsItemToJSON)),
    'refreshedAt': value.refreshedAt,
  };
}

