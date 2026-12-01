import { exists, mapValues } from '../../runtime.ts';
import {
  CreatorCardSetResponseData,
  CreatorCardSetResponseDataFromJSON,
  CreatorCardSetResponseDataFromJSONTyped,
  CreatorCardSetResponseDataToJSON,
} from './CreatorCardSetResponseData.ts';

export interface CreatorCardSetResponse {
  data: CreatorCardSetResponseData;
}

export function CreatorCardSetResponseFromJSON(json: any): CreatorCardSetResponse {
  return CreatorCardSetResponseFromJSONTyped(json, false);
}

export function CreatorCardSetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreatorCardSetResponseDataFromJSON(json['data']),
  };
}

export function CreatorCardSetResponseToJSON(value?: CreatorCardSetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreatorCardSetResponseDataToJSON(value.data),
  };
}

