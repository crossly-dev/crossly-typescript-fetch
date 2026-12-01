import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketingSubscribersItem,
  ListMarketingSubscribersItemFromJSON,
  ListMarketingSubscribersItemFromJSONTyped,
  ListMarketingSubscribersItemToJSON,
} from '../marketing/ListMarketingSubscribersItem.ts';

export interface MarketingSubscriberResponse {
  data: ListMarketingSubscribersItem;
}

export function MarketingSubscriberResponseFromJSON(json: any): MarketingSubscriberResponse {
  return MarketingSubscriberResponseFromJSONTyped(json, false);
}

export function MarketingSubscriberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): MarketingSubscriberResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListMarketingSubscribersItemFromJSON(json['data']),
  };
}

export function MarketingSubscriberResponseToJSON(value?: MarketingSubscriberResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListMarketingSubscribersItemToJSON(value.data),
  };
}

