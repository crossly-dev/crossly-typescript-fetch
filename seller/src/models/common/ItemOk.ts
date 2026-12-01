import { exists, mapValues } from '../../runtime.ts';
export interface ItemOk {
  item: string;
  ok: boolean;
}

export function ItemOkFromJSON(json: any): ItemOk {
  return ItemOkFromJSONTyped(json, false);
}

export function ItemOkFromJSONTyped(json: any, ignoreDiscriminator: boolean): ItemOk {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'item': json['item'],
    'ok': json['ok'],
  };
}

export function ItemOkToJSON(value?: ItemOk | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'item': value.item,
    'ok': value.ok,
  };
}

