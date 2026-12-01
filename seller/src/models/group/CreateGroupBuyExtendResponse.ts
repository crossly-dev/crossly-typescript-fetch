import { exists, mapValues } from '../../runtime.ts';
import {
  CreateGroupBuyExtendResponseData,
  CreateGroupBuyExtendResponseDataFromJSON,
  CreateGroupBuyExtendResponseDataFromJSONTyped,
  CreateGroupBuyExtendResponseDataToJSON,
} from './CreateGroupBuyExtendResponseData.ts';

export interface CreateGroupBuyExtendResponse {
  data: CreateGroupBuyExtendResponseData;
}

export function CreateGroupBuyExtendResponseFromJSON(json: any): CreateGroupBuyExtendResponse {
  return CreateGroupBuyExtendResponseFromJSONTyped(json, false);
}

export function CreateGroupBuyExtendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyExtendResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateGroupBuyExtendResponseDataFromJSON(json['data']),
  };
}

export function CreateGroupBuyExtendResponseToJSON(value?: CreateGroupBuyExtendResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateGroupBuyExtendResponseDataToJSON(value.data),
  };
}

