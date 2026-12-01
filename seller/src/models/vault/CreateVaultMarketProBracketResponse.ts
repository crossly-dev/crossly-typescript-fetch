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

export interface CreateVaultMarketProBracketResponse {
  entry: CreateVaultMarketProOrderResponse;
  link: ListVaultMarketProLinksItem;
}

export function CreateVaultMarketProBracketResponseFromJSON(json: any): CreateVaultMarketProBracketResponse {
  return CreateVaultMarketProBracketResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketProBracketResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProBracketResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entry': CreateVaultMarketProOrderResponseFromJSON(json['entry']),
    'link': ListVaultMarketProLinksItemFromJSON(json['link']),
  };
}

export function CreateVaultMarketProBracketResponseToJSON(value?: CreateVaultMarketProBracketResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entry': CreateVaultMarketProOrderResponseToJSON(value.entry),
    'link': ListVaultMarketProLinksItemToJSON(value.link),
  };
}

