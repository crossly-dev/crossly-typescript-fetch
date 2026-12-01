import { exists, mapValues } from '../../runtime.ts';
import {
  ListLiveStreamClipsItem,
  ListLiveStreamClipsItemFromJSON,
  ListLiveStreamClipsItemFromJSONTyped,
  ListLiveStreamClipsItemToJSON,
} from './ListLiveStreamClipsItem.ts';

export interface CreateLiveStreamClipResponse {
  data: ListLiveStreamClipsItem;
}

export function CreateLiveStreamClipResponseFromJSON(json: any): CreateLiveStreamClipResponse {
  return CreateLiveStreamClipResponseFromJSONTyped(json, false);
}

export function CreateLiveStreamClipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamClipResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListLiveStreamClipsItemFromJSON(json['data']),
  };
}

export function CreateLiveStreamClipResponseToJSON(value?: CreateLiveStreamClipResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListLiveStreamClipsItemToJSON(value.data),
  };
}

