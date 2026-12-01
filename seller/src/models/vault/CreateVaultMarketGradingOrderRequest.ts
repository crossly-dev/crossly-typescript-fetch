import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketGradingOrderRequestCards,
  CreateVaultMarketGradingOrderRequestCardsFromJSON,
  CreateVaultMarketGradingOrderRequestCardsFromJSONTyped,
  CreateVaultMarketGradingOrderRequestCardsToJSON,
} from './CreateVaultMarketGradingOrderRequestCards.ts';

export interface CreateVaultMarketGradingOrderRequest {
  graderSlug: string;
  tierSlug: string;
  cards: Array<CreateVaultMarketGradingOrderRequestCards>;
  addOns?: Array<string>;
  note?: string | null;
}

export function CreateVaultMarketGradingOrderRequestFromJSON(json: any): CreateVaultMarketGradingOrderRequest {
  return CreateVaultMarketGradingOrderRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketGradingOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingOrderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graderSlug': json['graderSlug'],
    'tierSlug': json['tierSlug'],
    'cards': ((json['cards'] as Array<any>).map(CreateVaultMarketGradingOrderRequestCardsFromJSON)),
    'addOns': !exists(json, 'addOns') ? undefined : json['addOns'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateVaultMarketGradingOrderRequestToJSON(value?: CreateVaultMarketGradingOrderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graderSlug': value.graderSlug,
    'tierSlug': value.tierSlug,
    'cards': ((value.cards as Array<any>).map(CreateVaultMarketGradingOrderRequestCardsToJSON)),
    'addOns': value.addOns,
    'note': value.note,
  };
}

