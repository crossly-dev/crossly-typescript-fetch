import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketInstantExitResponseQuote,
  CreateVaultMarketInstantExitResponseQuoteFromJSON,
  CreateVaultMarketInstantExitResponseQuoteFromJSONTyped,
  CreateVaultMarketInstantExitResponseQuoteToJSON,
} from './CreateVaultMarketInstantExitResponseQuote.ts';
import {
  CreateVaultMarketProOrderResponse,
  CreateVaultMarketProOrderResponseFromJSON,
  CreateVaultMarketProOrderResponseFromJSONTyped,
  CreateVaultMarketProOrderResponseToJSON,
} from './CreateVaultMarketProOrderResponse.ts';

export interface CreateVaultMarketInstantExitResponse {
  status: CreateVaultMarketInstantExitResponseStatusEnum;
  filledCents?: number | null;
  quote: CreateVaultMarketInstantExitResponseQuote;
  order: CreateVaultMarketProOrderResponse;
}

export enum CreateVaultMarketInstantExitResponseStatusEnum {
  Missed = 'missed',
  Filled = 'filled'
}

export function CreateVaultMarketInstantExitResponseFromJSON(json: any): CreateVaultMarketInstantExitResponse {
  return CreateVaultMarketInstantExitResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketInstantExitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketInstantExitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'filledCents': !exists(json, 'filledCents') ? undefined : json['filledCents'],
    'quote': CreateVaultMarketInstantExitResponseQuoteFromJSON(json['quote']),
    'order': CreateVaultMarketProOrderResponseFromJSON(json['order']),
  };
}

export function CreateVaultMarketInstantExitResponseToJSON(value?: CreateVaultMarketInstantExitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'filledCents': value.filledCents,
    'quote': CreateVaultMarketInstantExitResponseQuoteToJSON(value.quote),
    'order': CreateVaultMarketProOrderResponseToJSON(value.order),
  };
}

