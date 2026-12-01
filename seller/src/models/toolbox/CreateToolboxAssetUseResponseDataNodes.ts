import { exists, mapValues } from '../../runtime.ts';
export interface CreateToolboxAssetUseResponseDataNodes {
  _class: string;
  name?: string | null;
  props?: { [key: string]: any; } | null;
  attributes?: { [key: string]: any; } | null;
  tags?: Array<string> | null;
  children?: Array<{ [key: string]: any; }> | null;
}

export function CreateToolboxAssetUseResponseDataNodesFromJSON(json: any): CreateToolboxAssetUseResponseDataNodes {
  return CreateToolboxAssetUseResponseDataNodesFromJSONTyped(json, false);
}

export function CreateToolboxAssetUseResponseDataNodesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetUseResponseDataNodes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_class': json['class'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'props': !exists(json, 'props') ? undefined : json['props'],
    'attributes': !exists(json, 'attributes') ? undefined : json['attributes'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'children': !exists(json, 'children') ? undefined : json['children'],
  };
}

export function CreateToolboxAssetUseResponseDataNodesToJSON(value?: CreateToolboxAssetUseResponseDataNodes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'class': value._class,
    'name': value.name,
    'props': value.props,
    'attributes': value.attributes,
    'tags': value.tags,
    'children': value.children,
  };
}

