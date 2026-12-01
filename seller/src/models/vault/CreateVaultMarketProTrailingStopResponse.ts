import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketProOrderResponse,
  CreateVaultMarketProOrderResponseFromJSON,
  CreateVaultMarketProOrderResponseFromJSONTyped,
  CreateVaultMarketProOrderResponseToJSON,
} from './CreateVaultMarketProOrderResponse.ts';
import {
  ListVaultMarketProLinksItem,
  ListVaultMarketProLinksItemFromJSON,
  ListVaultMarketProLinksItemFromJSONTyped,
  ListVaultMarketProLinksItemToJSON,
} from './ListVaultMarketProLinksItem.ts';

export interface CreateVaultMarketProTrailingStopResponse {
  order: CreateVaultMarketProOrderResponse;
  link: ListVaultMarketProLinksItem;
}

export function CreateVaultMarketProTrailingStopResponseFromJSON(json: any): CreateVaultMarketProTrailingStopResponse {
  return CreateVaultMarketProTrailingStopResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketProTrailingStopResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProTrailingStopResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'order': CreateVaultMarketProOrderResponseFromJSON(json['order']),
    'link': ListVaultMarketProLinksItemFromJSON(json['link']),
  };
}

export function CreateVaultMarketProTrailingStopResponseToJSON(value?: CreateVaultMarketProTrailingStopResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'order': CreateVaultMarketProOrderResponseToJSON(value.order),
    'link': ListVaultMarketProLinksItemToJSON(value.link),
  };
}

