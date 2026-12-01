import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldQuestsItem {
  key: string;
  pin: string;
  goal: string;
  target: number;
  count: number;
  done: boolean;
  colour: string;
}

export function ListWorldQuestsItemFromJSON(json: any): ListWorldQuestsItem {
  return ListWorldQuestsItemFromJSONTyped(json, false);
}

export function ListWorldQuestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldQuestsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'pin': json['pin'],
    'goal': json['goal'],
    'target': json['target'],
    'count': json['count'],
    'done': json['done'],
    'colour': json['colour'],
  };
}

export function ListWorldQuestsItemToJSON(value?: ListWorldQuestsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'pin': value.pin,
    'goal': value.goal,
    'target': value.target,
    'count': value.count,
    'done': value.done,
    'colour': value.colour,
  };
}

