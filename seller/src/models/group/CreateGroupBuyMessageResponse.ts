import { exists, mapValues } from '../../runtime.ts';
import {
  CreateGroupBuyMessageResponseData,
  CreateGroupBuyMessageResponseDataFromJSON,
  CreateGroupBuyMessageResponseDataFromJSONTyped,
  CreateGroupBuyMessageResponseDataToJSON,
} from './CreateGroupBuyMessageResponseData.ts';

export interface CreateGroupBuyMessageResponse {
  data: CreateGroupBuyMessageResponseData;
}

export function CreateGroupBuyMessageResponseFromJSON(json: any): CreateGroupBuyMessageResponse {
  return CreateGroupBuyMessageResponseFromJSONTyped(json, false);
}

export function CreateGroupBuyMessageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyMessageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateGroupBuyMessageResponseDataFromJSON(json['data']),
  };
}

export function CreateGroupBuyMessageResponseToJSON(value?: CreateGroupBuyMessageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateGroupBuyMessageResponseDataToJSON(value.data),
  };
}

