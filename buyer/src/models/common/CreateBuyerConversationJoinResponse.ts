import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerConversationJoinResponseData,
  CreateBuyerConversationJoinResponseDataFromJSON,
  CreateBuyerConversationJoinResponseDataFromJSONTyped,
  CreateBuyerConversationJoinResponseDataToJSON,
} from './CreateBuyerConversationJoinResponseData.ts';

export interface CreateBuyerConversationJoinResponse {
  data: CreateBuyerConversationJoinResponseData;
}

export function CreateBuyerConversationJoinResponseFromJSON(json: any): CreateBuyerConversationJoinResponse {
  return CreateBuyerConversationJoinResponseFromJSONTyped(json, false);
}

export function CreateBuyerConversationJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerConversationJoinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerConversationJoinResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerConversationJoinResponseToJSON(value?: CreateBuyerConversationJoinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerConversationJoinResponseDataToJSON(value.data),
  };
}

