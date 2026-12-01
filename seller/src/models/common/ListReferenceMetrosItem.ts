import { exists, mapValues } from '../../runtime.ts';
export interface ListReferenceMetrosItem {
  level: ListReferenceMetrosItemLevelEnum;
  code: string;
  title: string;
  /**
   * Two-letter state codes the area touches, sorted.
   */
  states: Array<string>;
  /**
   * ZIP codes mapped to the area.
   */
  zipCount: number;
}

export enum ListReferenceMetrosItemLevelEnum {
  Csa = 'csa',
  Cbsa = 'cbsa'
}

export function ListReferenceMetrosItemFromJSON(json: any): ListReferenceMetrosItem {
  return ListReferenceMetrosItemFromJSONTyped(json, false);
}

export function ListReferenceMetrosItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListReferenceMetrosItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'level': json['level'],
    'code': json['code'],
    'title': json['title'],
    'states': json['states'],
    'zipCount': json['zipCount'],
  };
}

export function ListReferenceMetrosItemToJSON(value?: ListReferenceMetrosItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'level': value.level,
    'code': value.code,
    'title': value.title,
    'states': value.states,
    'zipCount': value.zipCount,
  };
}

