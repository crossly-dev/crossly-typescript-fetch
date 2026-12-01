import { exists, mapValues } from '../../runtime.ts';
import {
  CreateRentalExtensionDecideResponseData,
  CreateRentalExtensionDecideResponseDataFromJSON,
  CreateRentalExtensionDecideResponseDataFromJSONTyped,
  CreateRentalExtensionDecideResponseDataToJSON,
} from './CreateRentalExtensionDecideResponseData.ts';

export interface CreateRentalExtensionDecideResponse {
  data: CreateRentalExtensionDecideResponseData;
}

export function CreateRentalExtensionDecideResponseFromJSON(json: any): CreateRentalExtensionDecideResponse {
  return CreateRentalExtensionDecideResponseFromJSONTyped(json, false);
}

export function CreateRentalExtensionDecideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalExtensionDecideResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateRentalExtensionDecideResponseDataFromJSON(json['data']),
  };
}

export function CreateRentalExtensionDecideResponseToJSON(value?: CreateRentalExtensionDecideResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateRentalExtensionDecideResponseDataToJSON(value.data),
  };
}

