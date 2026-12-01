import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleGroupResponseData,
  CreateWholesaleGroupResponseDataFromJSON,
  CreateWholesaleGroupResponseDataFromJSONTyped,
  CreateWholesaleGroupResponseDataToJSON,
} from './CreateWholesaleGroupResponseData.ts';

export interface CreateWholesaleGroupResponse {
  data: CreateWholesaleGroupResponseData;
}

export function CreateWholesaleGroupResponseFromJSON(json: any): CreateWholesaleGroupResponse {
  return CreateWholesaleGroupResponseFromJSONTyped(json, false);
}

export function CreateWholesaleGroupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleGroupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleGroupResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleGroupResponseToJSON(value?: CreateWholesaleGroupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleGroupResponseDataToJSON(value.data),
  };
}

