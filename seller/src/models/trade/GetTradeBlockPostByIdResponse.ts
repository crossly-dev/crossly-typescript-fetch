import { exists, mapValues } from '../../runtime.ts';
import {
  GetTradeBlockPostByIdResponsePost,
  GetTradeBlockPostByIdResponsePostFromJSON,
  GetTradeBlockPostByIdResponsePostFromJSONTyped,
  GetTradeBlockPostByIdResponsePostToJSON,
} from './GetTradeBlockPostByIdResponsePost.ts';

export interface GetTradeBlockPostByIdResponse {
  post: GetTradeBlockPostByIdResponsePost;
}

export function GetTradeBlockPostByIdResponseFromJSON(json: any): GetTradeBlockPostByIdResponse {
  return GetTradeBlockPostByIdResponseFromJSONTyped(json, false);
}

export function GetTradeBlockPostByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTradeBlockPostByIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'post': GetTradeBlockPostByIdResponsePostFromJSON(json['post']),
  };
}

export function GetTradeBlockPostByIdResponseToJSON(value?: GetTradeBlockPostByIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'post': GetTradeBlockPostByIdResponsePostToJSON(value.post),
  };
}

