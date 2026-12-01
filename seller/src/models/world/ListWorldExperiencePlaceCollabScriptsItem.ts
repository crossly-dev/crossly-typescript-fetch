import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperiencePlaceCollabScriptsItem {
  nodeId: string;
  path: string;
  baseSource: string;
  source: string;
  baseSeq: number;
  /**
   * The script as it is in the session now (null when it was deleted).
   */
  currentSource?: string | null;
  /**
   * Somebody committed to this script since the draft started.
   */
  stale: boolean;
  updatedAt: string;
}

export function ListWorldExperiencePlaceCollabScriptsItemFromJSON(json: any): ListWorldExperiencePlaceCollabScriptsItem {
  return ListWorldExperiencePlaceCollabScriptsItemFromJSONTyped(json, false);
}

export function ListWorldExperiencePlaceCollabScriptsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlaceCollabScriptsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nodeId': json['nodeId'],
    'path': json['path'],
    'baseSource': json['baseSource'],
    'source': json['source'],
    'baseSeq': json['baseSeq'],
    'currentSource': !exists(json, 'currentSource') ? undefined : json['currentSource'],
    'stale': json['stale'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListWorldExperiencePlaceCollabScriptsItemToJSON(value?: ListWorldExperiencePlaceCollabScriptsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nodeId': value.nodeId,
    'path': value.path,
    'baseSource': value.baseSource,
    'source': value.source,
    'baseSeq': value.baseSeq,
    'currentSource': value.currentSource,
    'stale': value.stale,
    'updatedAt': value.updatedAt,
  };
}

