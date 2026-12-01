import { exists, mapValues } from '../../runtime.ts';
import {
  GetToolboxPurchaseResponseData,
  GetToolboxPurchaseResponseDataFromJSON,
  GetToolboxPurchaseResponseDataFromJSONTyped,
  GetToolboxPurchaseResponseDataToJSON,
} from './GetToolboxPurchaseResponseData.ts';

export interface GetToolboxPurchaseResponse {
  data: GetToolboxPurchaseResponseData;
}

export function GetToolboxPurchaseResponseFromJSON(json: any): GetToolboxPurchaseResponse {
  return GetToolboxPurchaseResponseFromJSONTyped(json, false);
}

export function GetToolboxPurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxPurchaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetToolboxPurchaseResponseDataFromJSON(json['data']),
  };
}

export function GetToolboxPurchaseResponseToJSON(value?: GetToolboxPurchaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetToolboxPurchaseResponseDataToJSON(value.data),
  };
}

