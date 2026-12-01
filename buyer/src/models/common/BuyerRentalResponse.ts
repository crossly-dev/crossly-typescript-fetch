import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerRentalResponseData,
  BuyerRentalResponseDataFromJSON,
  BuyerRentalResponseDataFromJSONTyped,
  BuyerRentalResponseDataToJSON,
} from './BuyerRentalResponseData.ts';

export interface BuyerRentalResponse {
  data: BuyerRentalResponseData;
}

export function BuyerRentalResponseFromJSON(json: any): BuyerRentalResponse {
  return BuyerRentalResponseFromJSONTyped(json, false);
}

export function BuyerRentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerRentalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': BuyerRentalResponseDataFromJSON(json['data']),
  };
}

export function BuyerRentalResponseToJSON(value?: BuyerRentalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': BuyerRentalResponseDataToJSON(value.data),
  };
}

