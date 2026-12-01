import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldDmItem {
  id: string;
  from: string;
  text: string;
  at: string;
  mine: boolean;
}

export function GetWorldDmItemFromJSON(json: any): GetWorldDmItem {
  return GetWorldDmItemFromJSONTyped(json, false);
}

export function GetWorldDmItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldDmItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'from': json['from'],
    'text': json['text'],
    'at': json['at'],
    'mine': json['mine'],
  };
}

export function GetWorldDmItemToJSON(value?: GetWorldDmItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'from': value.from,
    'text': value.text,
    'at': value.at,
    'mine': value.mine,
  };
}

