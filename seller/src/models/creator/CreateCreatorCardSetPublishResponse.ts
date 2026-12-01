import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorCardSetPublishResponseData,
  CreateCreatorCardSetPublishResponseDataFromJSON,
  CreateCreatorCardSetPublishResponseDataFromJSONTyped,
  CreateCreatorCardSetPublishResponseDataToJSON,
} from './CreateCreatorCardSetPublishResponseData.ts';

export interface CreateCreatorCardSetPublishResponse {
  data: CreateCreatorCardSetPublishResponseData;
}

export function CreateCreatorCardSetPublishResponseFromJSON(json: any): CreateCreatorCardSetPublishResponse {
  return CreateCreatorCardSetPublishResponseFromJSONTyped(json, false);
}

export function CreateCreatorCardSetPublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCardSetPublishResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCreatorCardSetPublishResponseDataFromJSON(json['data']),
  };
}

export function CreateCreatorCardSetPublishResponseToJSON(value?: CreateCreatorCardSetPublishResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCreatorCardSetPublishResponseDataToJSON(value.data),
  };
}

