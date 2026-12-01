import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontConsignmentIntakeAcceptResponseData,
  CreateStorefrontConsignmentIntakeAcceptResponseDataFromJSON,
  CreateStorefrontConsignmentIntakeAcceptResponseDataFromJSONTyped,
  CreateStorefrontConsignmentIntakeAcceptResponseDataToJSON,
} from './CreateStorefrontConsignmentIntakeAcceptResponseData.ts';

export interface CreateStorefrontConsignmentIntakeAcceptResponse {
  data: CreateStorefrontConsignmentIntakeAcceptResponseData;
}

export function CreateStorefrontConsignmentIntakeAcceptResponseFromJSON(json: any): CreateStorefrontConsignmentIntakeAcceptResponse {
  return CreateStorefrontConsignmentIntakeAcceptResponseFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentIntakeAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentIntakeAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStorefrontConsignmentIntakeAcceptResponseDataFromJSON(json['data']),
  };
}

export function CreateStorefrontConsignmentIntakeAcceptResponseToJSON(value?: CreateStorefrontConsignmentIntakeAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStorefrontConsignmentIntakeAcceptResponseDataToJSON(value.data),
  };
}

