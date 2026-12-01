import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldHuntResponseDataKeys {
  key: GetWorldHuntResponseDataKeysKeyEnum;
  name: string;
  colour: string;
  /**
   * The riddle, once it is yours to read (the next key's and every held key's); null before.
   */
  clue?: string | null;
  /**
   * When you picked it up (ISO), or null.
   */
  heldAt?: string | null;
}

export enum GetWorldHuntResponseDataKeysKeyEnum {
  Copper = 'copper',
  Jade = 'jade',
  Crystal = 'crystal'
}

export function GetWorldHuntResponseDataKeysFromJSON(json: any): GetWorldHuntResponseDataKeys {
  return GetWorldHuntResponseDataKeysFromJSONTyped(json, false);
}

export function GetWorldHuntResponseDataKeysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHuntResponseDataKeys {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'name': json['name'],
    'colour': json['colour'],
    'clue': !exists(json, 'clue') ? undefined : json['clue'],
    'heldAt': !exists(json, 'heldAt') ? undefined : json['heldAt'],
  };
}

export function GetWorldHuntResponseDataKeysToJSON(value?: GetWorldHuntResponseDataKeys | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'name': value.name,
    'colour': value.colour,
    'clue': value.clue,
    'heldAt': value.heldAt,
  };
}

