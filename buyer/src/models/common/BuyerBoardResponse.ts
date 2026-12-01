import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerBoardResponseData,
  BuyerBoardResponseDataFromJSON,
  BuyerBoardResponseDataFromJSONTyped,
  BuyerBoardResponseDataToJSON,
} from './BuyerBoardResponseData.ts';

export interface BuyerBoardResponse {
  data: BuyerBoardResponseData;
}

export function BuyerBoardResponseFromJSON(json: any): BuyerBoardResponse {
  return BuyerBoardResponseFromJSONTyped(json, false);
}

export function BuyerBoardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerBoardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': BuyerBoardResponseDataFromJSON(json['data']),
  };
}

export function BuyerBoardResponseToJSON(value?: BuyerBoardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': BuyerBoardResponseDataToJSON(value.data),
  };
}

