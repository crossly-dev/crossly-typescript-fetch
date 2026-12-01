import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBuyerHomePetActiveResponseData,
  UpdateBuyerHomePetActiveResponseDataFromJSON,
  UpdateBuyerHomePetActiveResponseDataFromJSONTyped,
  UpdateBuyerHomePetActiveResponseDataToJSON,
} from './UpdateBuyerHomePetActiveResponseData.ts';

export interface UpdateBuyerHomePetActiveResponse {
  data: UpdateBuyerHomePetActiveResponseData;
}

export function UpdateBuyerHomePetActiveResponseFromJSON(json: any): UpdateBuyerHomePetActiveResponse {
  return UpdateBuyerHomePetActiveResponseFromJSONTyped(json, false);
}

export function UpdateBuyerHomePetActiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomePetActiveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateBuyerHomePetActiveResponseDataFromJSON(json['data']),
  };
}

export function UpdateBuyerHomePetActiveResponseToJSON(value?: UpdateBuyerHomePetActiveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateBuyerHomePetActiveResponseDataToJSON(value.data),
  };
}

