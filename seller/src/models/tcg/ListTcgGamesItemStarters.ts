import { exists, mapValues } from '../../runtime.ts';
export interface ListTcgGamesItemStarters {
  key: string;
  name: string;
}

export function ListTcgGamesItemStartersFromJSON(json: any): ListTcgGamesItemStarters {
  return ListTcgGamesItemStartersFromJSONTyped(json, false);
}

export function ListTcgGamesItemStartersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgGamesItemStarters {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'name': json['name'],
  };
}

export function ListTcgGamesItemStartersToJSON(value?: ListTcgGamesItemStarters | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'name': value.name,
  };
}

