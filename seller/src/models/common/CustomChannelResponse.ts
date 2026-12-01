import { exists, mapValues } from '../../runtime.ts';
import {
  ListCustomChannelsItem,
  ListCustomChannelsItemFromJSON,
  ListCustomChannelsItemFromJSONTyped,
  ListCustomChannelsItemToJSON,
} from '../custom/ListCustomChannelsItem.ts';

export interface CustomChannelResponse {
  data: ListCustomChannelsItem;
}

export function CustomChannelResponseFromJSON(json: any): CustomChannelResponse {
  return CustomChannelResponseFromJSONTyped(json, false);
}

export function CustomChannelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CustomChannelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListCustomChannelsItemFromJSON(json['data']),
  };
}

export function CustomChannelResponseToJSON(value?: CustomChannelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListCustomChannelsItemToJSON(value.data),
  };
}

