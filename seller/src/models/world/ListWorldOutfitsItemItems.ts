import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldOutfitsItemItems {
  /**
   * avatar_head | avatar_body | avatar_legs | avatar_feet | avatar_back
   */
  slot: string;
  door: ListWorldOutfitsItemItemsDoorEnum;
  /**
   * cosmeticId, receiptId or inventoryItemId, by door.
   */
  id: string;
  /**
   * What it was called when saved, for "skipped: <label>".
   */
  label: string;
}

export enum ListWorldOutfitsItemItemsDoorEnum {
  Receipt = 'receipt',
  Stock = 'stock',
  Cosmetic = 'cosmetic'
}

export function ListWorldOutfitsItemItemsFromJSON(json: any): ListWorldOutfitsItemItems {
  return ListWorldOutfitsItemItemsFromJSONTyped(json, false);
}

export function ListWorldOutfitsItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldOutfitsItemItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slot': json['slot'],
    'door': json['door'],
    'id': json['id'],
    'label': json['label'],
  };
}

export function ListWorldOutfitsItemItemsToJSON(value?: ListWorldOutfitsItemItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slot': value.slot,
    'door': value.door,
    'id': value.id,
    'label': value.label,
  };
}

