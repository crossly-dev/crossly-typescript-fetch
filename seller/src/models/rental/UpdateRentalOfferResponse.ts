import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateRentalOfferResponseData,
  UpdateRentalOfferResponseDataFromJSON,
  UpdateRentalOfferResponseDataFromJSONTyped,
  UpdateRentalOfferResponseDataToJSON,
} from './UpdateRentalOfferResponseData.ts';

export interface UpdateRentalOfferResponse {
  data: UpdateRentalOfferResponseData;
}

export function UpdateRentalOfferResponseFromJSON(json: any): UpdateRentalOfferResponse {
  return UpdateRentalOfferResponseFromJSONTyped(json, false);
}

export function UpdateRentalOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRentalOfferResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateRentalOfferResponseDataFromJSON(json['data']),
  };
}

export function UpdateRentalOfferResponseToJSON(value?: UpdateRentalOfferResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateRentalOfferResponseDataToJSON(value.data),
  };
}

