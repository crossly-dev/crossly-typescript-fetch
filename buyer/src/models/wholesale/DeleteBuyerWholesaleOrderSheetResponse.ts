import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteBuyerWholesaleOrderSheetResponseData,
  DeleteBuyerWholesaleOrderSheetResponseDataFromJSON,
  DeleteBuyerWholesaleOrderSheetResponseDataFromJSONTyped,
  DeleteBuyerWholesaleOrderSheetResponseDataToJSON,
} from './DeleteBuyerWholesaleOrderSheetResponseData.ts';

export interface DeleteBuyerWholesaleOrderSheetResponse {
  data: DeleteBuyerWholesaleOrderSheetResponseData;
}

export function DeleteBuyerWholesaleOrderSheetResponseFromJSON(json: any): DeleteBuyerWholesaleOrderSheetResponse {
  return DeleteBuyerWholesaleOrderSheetResponseFromJSONTyped(json, false);
}

export function DeleteBuyerWholesaleOrderSheetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerWholesaleOrderSheetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteBuyerWholesaleOrderSheetResponseDataFromJSON(json['data']),
  };
}

export function DeleteBuyerWholesaleOrderSheetResponseToJSON(value?: DeleteBuyerWholesaleOrderSheetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteBuyerWholesaleOrderSheetResponseDataToJSON(value.data),
  };
}

