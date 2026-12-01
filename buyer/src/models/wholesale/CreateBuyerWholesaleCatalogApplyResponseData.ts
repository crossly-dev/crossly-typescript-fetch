import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerWholesaleCatalogApplyResponseData {
  outcome: string;
}

export function CreateBuyerWholesaleCatalogApplyResponseDataFromJSON(json: any): CreateBuyerWholesaleCatalogApplyResponseData {
  return CreateBuyerWholesaleCatalogApplyResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleCatalogApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleCatalogApplyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'outcome': json['outcome'],
  };
}

export function CreateBuyerWholesaleCatalogApplyResponseDataToJSON(value?: CreateBuyerWholesaleCatalogApplyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'outcome': value.outcome,
  };
}

