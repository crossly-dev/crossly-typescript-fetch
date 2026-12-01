import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderPickListResponseGroups {
  /**
   * The bin code; null = items with no bin recorded.
   */
  bin?: string | null;
  lines: Array<{ [key: string]: any; }>;
}

export function GetOrderPickListResponseGroupsFromJSON(json: any): GetOrderPickListResponseGroups {
  return GetOrderPickListResponseGroupsFromJSONTyped(json, false);
}

export function GetOrderPickListResponseGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderPickListResponseGroups {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bin': !exists(json, 'bin') ? undefined : json['bin'],
    'lines': json['lines'],
  };
}

export function GetOrderPickListResponseGroupsToJSON(value?: GetOrderPickListResponseGroups | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bin': value.bin,
    'lines': value.lines,
  };
}

