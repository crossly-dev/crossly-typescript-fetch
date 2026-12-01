import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceAssistantResponseDataChangesItem {
  kind: string;
  path?: string;
  newSource?: string;
  baseSource?: string | null;
  note?: string | null;
  parentPath?: string;
  nodes?: Array<{ [key: string]: any; }>;
  ops?: Array<any>;
}

export function CreateWorldExperiencePlaceAssistantResponseDataChangesItemFromJSON(json: any): CreateWorldExperiencePlaceAssistantResponseDataChangesItem {
  return CreateWorldExperiencePlaceAssistantResponseDataChangesItemFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceAssistantResponseDataChangesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantResponseDataChangesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'path': !exists(json, 'path') ? undefined : json['path'],
    'newSource': !exists(json, 'newSource') ? undefined : json['newSource'],
    'baseSource': !exists(json, 'baseSource') ? undefined : json['baseSource'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'parentPath': !exists(json, 'parentPath') ? undefined : json['parentPath'],
    'nodes': !exists(json, 'nodes') ? undefined : json['nodes'],
    'ops': !exists(json, 'ops') ? undefined : json['ops'],
  };
}

export function CreateWorldExperiencePlaceAssistantResponseDataChangesItemToJSON(value?: CreateWorldExperiencePlaceAssistantResponseDataChangesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'path': value.path,
    'newSource': value.newSource,
    'baseSource': value.baseSource,
    'note': value.note,
    'parentPath': value.parentPath,
    'nodes': value.nodes,
    'ops': value.ops,
  };
}

