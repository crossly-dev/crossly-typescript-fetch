import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldStallBookingBoothResponseData,
  UpdateWorldStallBookingBoothResponseDataFromJSON,
  UpdateWorldStallBookingBoothResponseDataFromJSONTyped,
  UpdateWorldStallBookingBoothResponseDataToJSON,
} from './UpdateWorldStallBookingBoothResponseData.ts';

export interface UpdateWorldStallBookingBoothResponse {
  data: UpdateWorldStallBookingBoothResponseData;
}

export function UpdateWorldStallBookingBoothResponseFromJSON(json: any): UpdateWorldStallBookingBoothResponse {
  return UpdateWorldStallBookingBoothResponseFromJSONTyped(json, false);
}

export function UpdateWorldStallBookingBoothResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldStallBookingBoothResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldStallBookingBoothResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldStallBookingBoothResponseToJSON(value?: UpdateWorldStallBookingBoothResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldStallBookingBoothResponseDataToJSON(value.data),
  };
}

