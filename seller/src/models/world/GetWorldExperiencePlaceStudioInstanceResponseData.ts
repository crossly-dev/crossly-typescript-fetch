import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceStudioInstanceResponseDataChildren,
  GetWorldExperiencePlaceStudioInstanceResponseDataChildrenFromJSON,
  GetWorldExperiencePlaceStudioInstanceResponseDataChildrenFromJSONTyped,
  GetWorldExperiencePlaceStudioInstanceResponseDataChildrenToJSON,
} from './GetWorldExperiencePlaceStudioInstanceResponseDataChildren.ts';

export interface GetWorldExperiencePlaceStudioInstanceResponseData {
  path: string;
  id: string;
  _class: string;
  name: string;
  parent?: string | null;
  service: string;
  isService: boolean;
  props: { [key: string]: any; };
  attributes: { [key: string]: any; };
  tags: Array<string>;
  children: Array<GetWorldExperiencePlaceStudioInstanceResponseDataChildren>;
  seq: number;
}

export function GetWorldExperiencePlaceStudioInstanceResponseDataFromJSON(json: any): GetWorldExperiencePlaceStudioInstanceResponseData {
  return GetWorldExperiencePlaceStudioInstanceResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioInstanceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioInstanceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'path': json['path'],
    'id': json['id'],
    '_class': json['class'],
    'name': json['name'],
    'parent': !exists(json, 'parent') ? undefined : json['parent'],
    'service': json['service'],
    'isService': json['isService'],
    'props': json['props'],
    'attributes': json['attributes'],
    'tags': json['tags'],
    'children': ((json['children'] as Array<any>).map(GetWorldExperiencePlaceStudioInstanceResponseDataChildrenFromJSON)),
    'seq': json['seq'],
  };
}

export function GetWorldExperiencePlaceStudioInstanceResponseDataToJSON(value?: GetWorldExperiencePlaceStudioInstanceResponseData | null): any {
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
    'parent': value.parent,
    'service': value.service,
    'isService': value.isService,
    'props': value.props,
    'attributes': value.attributes,
    'tags': value.tags,
    'children': ((value.children as Array<any>).map(GetWorldExperiencePlaceStudioInstanceResponseDataChildrenToJSON)),
    'seq': value.seq,
  };
}

