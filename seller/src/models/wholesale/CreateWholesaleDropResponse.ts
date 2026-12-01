import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleDropResponseData,
  CreateWholesaleDropResponseDataFromJSON,
  CreateWholesaleDropResponseDataFromJSONTyped,
  CreateWholesaleDropResponseDataToJSON,
} from './CreateWholesaleDropResponseData.ts';

export interface CreateWholesaleDropResponse {
  data: CreateWholesaleDropResponseData;
}

export function CreateWholesaleDropResponseFromJSON(json: any): CreateWholesaleDropResponse {
  return CreateWholesaleDropResponseFromJSONTyped(json, false);
}

export function CreateWholesaleDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleDropResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleDropResponseToJSON(value?: CreateWholesaleDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleDropResponseDataToJSON(value.data),
  };
}

