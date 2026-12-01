import { exists, mapValues } from '../../runtime.ts';
import {
  LiveDestinationResponseData,
  LiveDestinationResponseDataFromJSON,
  LiveDestinationResponseDataFromJSONTyped,
  LiveDestinationResponseDataToJSON,
} from './LiveDestinationResponseData.ts';

export interface LiveDestinationResponse {
  data: LiveDestinationResponseData;
}

export function LiveDestinationResponseFromJSON(json: any): LiveDestinationResponse {
  return LiveDestinationResponseFromJSONTyped(json, false);
}

export function LiveDestinationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): LiveDestinationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': LiveDestinationResponseDataFromJSON(json['data']),
  };
}

export function LiveDestinationResponseToJSON(value?: LiveDestinationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': LiveDestinationResponseDataToJSON(value.data),
  };
}

