import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldDmsItemLast {
  text: string;
  at: string;
  mine: boolean;
}

export function ListWorldDmsItemLastFromJSON(json: any): ListWorldDmsItemLast {
  return ListWorldDmsItemLastFromJSONTyped(json, false);
}

export function ListWorldDmsItemLastFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDmsItemLast {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'text': json['text'],
    'at': json['at'],
    'mine': json['mine'],
  };
}

export function ListWorldDmsItemLastToJSON(value?: ListWorldDmsItemLast | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'text': value.text,
    'at': value.at,
    'mine': value.mine,
  };
}

