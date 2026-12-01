import { exists, mapValues } from '../../runtime.ts';
import {
  CreateRestockOrderReceiveResponseData,
  CreateRestockOrderReceiveResponseDataFromJSON,
  CreateRestockOrderReceiveResponseDataFromJSONTyped,
  CreateRestockOrderReceiveResponseDataToJSON,
} from './CreateRestockOrderReceiveResponseData.ts';

export interface CreateRestockOrderReceiveResponse {
  data: CreateRestockOrderReceiveResponseData;
}

export function CreateRestockOrderReceiveResponseFromJSON(json: any): CreateRestockOrderReceiveResponse {
  return CreateRestockOrderReceiveResponseFromJSONTyped(json, false);
}

export function CreateRestockOrderReceiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderReceiveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateRestockOrderReceiveResponseDataFromJSON(json['data']),
  };
}

export function CreateRestockOrderReceiveResponseToJSON(value?: CreateRestockOrderReceiveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateRestockOrderReceiveResponseDataToJSON(value.data),
  };
}

