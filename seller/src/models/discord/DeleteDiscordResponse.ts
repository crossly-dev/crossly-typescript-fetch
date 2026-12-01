import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteDiscordResponseData,
  DeleteDiscordResponseDataFromJSON,
  DeleteDiscordResponseDataFromJSONTyped,
  DeleteDiscordResponseDataToJSON,
} from './DeleteDiscordResponseData.ts';

export interface DeleteDiscordResponse {
  data: DeleteDiscordResponseData;
}

export function DeleteDiscordResponseFromJSON(json: any): DeleteDiscordResponse {
  return DeleteDiscordResponseFromJSONTyped(json, false);
}

export function DeleteDiscordResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteDiscordResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteDiscordResponseDataFromJSON(json['data']),
  };
}

export function DeleteDiscordResponseToJSON(value?: DeleteDiscordResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteDiscordResponseDataToJSON(value.data),
  };
}

