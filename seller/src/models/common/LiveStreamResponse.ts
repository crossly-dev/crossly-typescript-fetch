import { exists, mapValues } from '../../runtime.ts';
import {
  ListLiveStreamsItem,
  ListLiveStreamsItemFromJSON,
  ListLiveStreamsItemFromJSONTyped,
  ListLiveStreamsItemToJSON,
} from '../live/ListLiveStreamsItem.ts';

export interface LiveStreamResponse {
  data: ListLiveStreamsItem;
}

export function LiveStreamResponseFromJSON(json: any): LiveStreamResponse {
  return LiveStreamResponseFromJSONTyped(json, false);
}

export function LiveStreamResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): LiveStreamResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListLiveStreamsItemFromJSON(json['data']),
  };
}

export function LiveStreamResponseToJSON(value?: LiveStreamResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListLiveStreamsItemToJSON(value.data),
  };
}

