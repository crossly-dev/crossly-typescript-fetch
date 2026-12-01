import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOptionCombosItem,
  ListVaultMarketOptionCombosItemFromJSON,
  ListVaultMarketOptionCombosItemFromJSONTyped,
  ListVaultMarketOptionCombosItemToJSON,
} from './ListVaultMarketOptionCombosItem.ts';

export interface CreateVaultMarketOptionPracticeComboResponse {
  combo: ListVaultMarketOptionCombosItem;
  practice: boolean;
  makerNetCents: number;
  legPricesCents: Array<number>;
}

export function CreateVaultMarketOptionPracticeComboResponseFromJSON(json: any): CreateVaultMarketOptionPracticeComboResponse {
  return CreateVaultMarketOptionPracticeComboResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionPracticeComboResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionPracticeComboResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'combo': ListVaultMarketOptionCombosItemFromJSON(json['combo']),
    'practice': json['practice'],
    'makerNetCents': json['makerNetCents'],
    'legPricesCents': json['legPricesCents'],
  };
}

export function CreateVaultMarketOptionPracticeComboResponseToJSON(value?: CreateVaultMarketOptionPracticeComboResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'combo': ListVaultMarketOptionCombosItemToJSON(value.combo),
    'practice': value.practice,
    'makerNetCents': value.makerNetCents,
    'legPricesCents': value.legPricesCents,
  };
}

