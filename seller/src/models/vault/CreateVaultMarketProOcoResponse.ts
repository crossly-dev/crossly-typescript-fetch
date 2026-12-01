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

export interface CreateVaultMarketProOcoResponse {
  a: CreateVaultMarketProOrderResponse;
  b: CreateVaultMarketProOrderResponse;
  link: ListVaultMarketProLinksItem;
}

export function CreateVaultMarketProOcoResponseFromJSON(json: any): CreateVaultMarketProOcoResponse {
  return CreateVaultMarketProOcoResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketProOcoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProOcoResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'a': CreateVaultMarketProOrderResponseFromJSON(json['a']),
    'b': CreateVaultMarketProOrderResponseFromJSON(json['b']),
    'link': ListVaultMarketProLinksItemFromJSON(json['link']),
  };
}

export function CreateVaultMarketProOcoResponseToJSON(value?: CreateVaultMarketProOcoResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'a': CreateVaultMarketProOrderResponseToJSON(value.a),
    'b': CreateVaultMarketProOrderResponseToJSON(value.b),
    'link': ListVaultMarketProLinksItemToJSON(value.link),
  };
}

