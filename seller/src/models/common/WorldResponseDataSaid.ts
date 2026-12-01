import { exists, mapValues } from '../../runtime.ts';
export interface WorldResponseDataSaid {
  from: string;
  name: string;
  text: string;
  at: number;
}

export function WorldResponseDataSaidFromJSON(json: any): WorldResponseDataSaid {
  return WorldResponseDataSaidFromJSONTyped(json, false);
}

export function WorldResponseDataSaidFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldResponseDataSaid {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'name': json['name'],
    'text': json['text'],
    'at': json['at'],
  };
}

export function WorldResponseDataSaidToJSON(value?: WorldResponseDataSaid | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'name': value.name,
    'text': value.text,
    'at': value.at,
  };
}

