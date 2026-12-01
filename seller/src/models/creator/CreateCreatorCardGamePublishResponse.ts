import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorCardGamePublishResponseData,
  CreateCreatorCardGamePublishResponseDataFromJSON,
  CreateCreatorCardGamePublishResponseDataFromJSONTyped,
  CreateCreatorCardGamePublishResponseDataToJSON,
} from './CreateCreatorCardGamePublishResponseData.ts';

export interface CreateCreatorCardGamePublishResponse {
  data: CreateCreatorCardGamePublishResponseData;
}

export function CreateCreatorCardGamePublishResponseFromJSON(json: any): CreateCreatorCardGamePublishResponse {
  return CreateCreatorCardGamePublishResponseFromJSONTyped(json, false);
}

export function CreateCreatorCardGamePublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCardGamePublishResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCreatorCardGamePublishResponseDataFromJSON(json['data']),
  };
}

export function CreateCreatorCardGamePublishResponseToJSON(value?: CreateCreatorCardGamePublishResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCreatorCardGamePublishResponseDataToJSON(value.data),
  };
}

