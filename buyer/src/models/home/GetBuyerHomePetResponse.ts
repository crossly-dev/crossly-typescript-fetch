import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerHomePetResponseData,
  GetBuyerHomePetResponseDataFromJSON,
  GetBuyerHomePetResponseDataFromJSONTyped,
  GetBuyerHomePetResponseDataToJSON,
} from './GetBuyerHomePetResponseData.ts';

export interface GetBuyerHomePetResponse {
  data: GetBuyerHomePetResponseData;
}

export function GetBuyerHomePetResponseFromJSON(json: any): GetBuyerHomePetResponse {
  return GetBuyerHomePetResponseFromJSONTyped(json, false);
}

export function GetBuyerHomePetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerHomePetResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerHomePetResponseToJSON(value?: GetBuyerHomePetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerHomePetResponseDataToJSON(value.data),
  };
}

