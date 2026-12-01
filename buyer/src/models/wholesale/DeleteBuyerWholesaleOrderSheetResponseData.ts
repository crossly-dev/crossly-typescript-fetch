import { exists, mapValues } from '../../runtime.ts';
export interface DeleteBuyerWholesaleOrderSheetResponseData {
  deleted: boolean;
}

export function DeleteBuyerWholesaleOrderSheetResponseDataFromJSON(json: any): DeleteBuyerWholesaleOrderSheetResponseData {
  return DeleteBuyerWholesaleOrderSheetResponseDataFromJSONTyped(json, false);
}

export function DeleteBuyerWholesaleOrderSheetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerWholesaleOrderSheetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deleted': json['deleted'],
  };
}

export function DeleteBuyerWholesaleOrderSheetResponseDataToJSON(value?: DeleteBuyerWholesaleOrderSheetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deleted': value.deleted,
  };
}

