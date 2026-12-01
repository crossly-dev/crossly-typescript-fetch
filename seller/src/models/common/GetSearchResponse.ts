import { exists, mapValues } from '../../runtime.ts';
import {
  GetSearchResponseGroups,
  GetSearchResponseGroupsFromJSON,
  GetSearchResponseGroupsFromJSONTyped,
  GetSearchResponseGroupsToJSON,
} from './GetSearchResponseGroups.ts';
import {
  GetSearchResponseParsed,
  GetSearchResponseParsedFromJSON,
  GetSearchResponseParsedFromJSONTyped,
  GetSearchResponseParsedToJSON,
} from './GetSearchResponseParsed.ts';
import {
  GetSearchResponseTop,
  GetSearchResponseTopFromJSON,
  GetSearchResponseTopFromJSONTyped,
  GetSearchResponseTopToJSON,
} from './GetSearchResponseTop.ts';

export interface GetSearchResponse {
  query: string;
  parsed: GetSearchResponseParsed;
  /**
   * Groups with at least one hit, best group first (by its top score).
   */
  groups: Array<GetSearchResponseGroups>;
  top?: GetSearchResponseTop | null;
  tookMs: number;
}

export function GetSearchResponseFromJSON(json: any): GetSearchResponse {
  return GetSearchResponseFromJSONTyped(json, false);
}

export function GetSearchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSearchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'query': json['query'],
    'parsed': GetSearchResponseParsedFromJSON(json['parsed']),
    'groups': ((json['groups'] as Array<any>).map(GetSearchResponseGroupsFromJSON)),
    'top': !exists(json, 'top') ? undefined : GetSearchResponseTopFromJSON(json['top']),
    'tookMs': json['tookMs'],
  };
}

export function GetSearchResponseToJSON(value?: GetSearchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'query': value.query,
    'parsed': GetSearchResponseParsedToJSON(value.parsed),
    'groups': ((value.groups as Array<any>).map(GetSearchResponseGroupsToJSON)),
    'top': GetSearchResponseTopToJSON(value.top),
    'tookMs': value.tookMs,
  };
}

