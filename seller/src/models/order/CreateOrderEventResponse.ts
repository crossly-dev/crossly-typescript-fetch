import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderEventResponseData,
  CreateOrderEventResponseDataFromJSON,
  CreateOrderEventResponseDataFromJSONTyped,
  CreateOrderEventResponseDataToJSON,
} from './CreateOrderEventResponseData.ts';

export interface CreateOrderEventResponse {
  data: Array<CreateOrderEventResponseData>;
}

export function CreateOrderEventResponseFromJSON(json: any): CreateOrderEventResponse {
  return CreateOrderEventResponseFromJSONTyped(json, false);
}

export function CreateOrderEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderEventResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(CreateOrderEventResponseDataFromJSON)),
  };
}

export function CreateOrderEventResponseToJSON(value?: CreateOrderEventResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(CreateOrderEventResponseDataToJSON)),
  };
}

