import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerEventRsvpResponseData,
  CreateBuyerEventRsvpResponseDataFromJSON,
  CreateBuyerEventRsvpResponseDataFromJSONTyped,
  CreateBuyerEventRsvpResponseDataToJSON,
} from './CreateBuyerEventRsvpResponseData.ts';

export interface CreateBuyerEventRsvpResponse {
  data: CreateBuyerEventRsvpResponseData;
}

export function CreateBuyerEventRsvpResponseFromJSON(json: any): CreateBuyerEventRsvpResponse {
  return CreateBuyerEventRsvpResponseFromJSONTyped(json, false);
}

export function CreateBuyerEventRsvpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerEventRsvpResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerEventRsvpResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerEventRsvpResponseToJSON(value?: CreateBuyerEventRsvpResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerEventRsvpResponseDataToJSON(value.data),
  };
}

