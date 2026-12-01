import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPurchaseReturnResponseDataReasons,
  GetBuyerPurchaseReturnResponseDataReasonsFromJSON,
  GetBuyerPurchaseReturnResponseDataReasonsFromJSONTyped,
  GetBuyerPurchaseReturnResponseDataReasonsToJSON,
} from './GetBuyerPurchaseReturnResponseDataReasons.ts';

export interface GetBuyerPurchaseReturnResponseData {
  terms: { [key: string]: any; };
  reasons: Array<GetBuyerPurchaseReturnResponseDataReasons>;
  existing?: { [key: string]: any; } | null;
}

export function GetBuyerPurchaseReturnResponseDataFromJSON(json: any): GetBuyerPurchaseReturnResponseData {
  return GetBuyerPurchaseReturnResponseDataFromJSONTyped(json, false);
}

export function GetBuyerPurchaseReturnResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseReturnResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'terms': json['terms'],
    'reasons': ((json['reasons'] as Array<any>).map(GetBuyerPurchaseReturnResponseDataReasonsFromJSON)),
    'existing': !exists(json, 'existing') ? undefined : json['existing'],
  };
}

export function GetBuyerPurchaseReturnResponseDataToJSON(value?: GetBuyerPurchaseReturnResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'terms': value.terms,
    'reasons': ((value.reasons as Array<any>).map(GetBuyerPurchaseReturnResponseDataReasonsToJSON)),
    'existing': value.existing,
  };
}

