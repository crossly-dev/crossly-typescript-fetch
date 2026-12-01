import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperiencePlaceStudioTreeResponseDataNodes {
  path: string;
  id: string;
  _class: string;
  name: string;
  /**
   * Children not listed because of `depth` (0 when every child is listed).
   */
  hiddenChildren: number;
  children?: Array<{ [key: string]: any; }> | null;
  /**
   * Scripts: the source length, so an agent knows what to read.
   */
  sourceChars?: number | null;
  tags?: Array<string> | null;
}

export function GetWorldExperiencePlaceStudioTreeResponseDataNodesFromJSON(json: any): GetWorldExperiencePlaceStudioTreeResponseDataNodes {
  return GetWorldExperiencePlaceStudioTreeResponseDataNodesFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioTreeResponseDataNodesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioTreeResponseDataNodes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'path': json['path'],
    'id': json['id'],
    '_class': json['class'],
    'name': json['name'],
    'hiddenChildren': json['hiddenChildren'],
    'children': !exists(json, 'children') ? undefined : json['children'],
    'sourceChars': !exists(json, 'sourceChars') ? undefined : json['sourceChars'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
  };
}

export function GetWorldExperiencePlaceStudioTreeResponseDataNodesToJSON(value?: GetWorldExperiencePlaceStudioTreeResponseDataNodes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'path': value.path,
    'id': value.id,
    'class': value._class,
    'name': value.name,
    'hiddenChildren': value.hiddenChildren,
    'children': value.children,
    'sourceChars': value.sourceChars,
    'tags': value.tags,
  };
}

