import { exists, mapValues } from '../../runtime.ts';
import {
  RentalResponseData,
  RentalResponseDataFromJSON,
  RentalResponseDataFromJSONTyped,
  RentalResponseDataToJSON,
} from './RentalResponseData.ts';

export interface RentalResponse {
  data: RentalResponseData;
}

export function RentalResponseFromJSON(json: any): RentalResponse {
  return RentalResponseFromJSONTyped(json, false);
}

export function RentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): RentalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': RentalResponseDataFromJSON(json['data']),
  };
}

export function RentalResponseToJSON(value?: RentalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': RentalResponseDataToJSON(value.data),
  };
}

