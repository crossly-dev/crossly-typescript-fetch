import { exists, mapValues } from '../../runtime.ts';
export interface GetTaxonomyCategoryChildrenResponseChildren {
  id: string;
  label: string;
  leaf: boolean;
  parentId?: string | null;
  /**
   * Root-first ancestor path including the leaf, when the caller supplied
   * it. Suggestions carry it; the tree walk does not.
   */
  path?: string | null;
}

export function GetTaxonomyCategoryChildrenResponseChildrenFromJSON(json: any): GetTaxonomyCategoryChildrenResponseChildren {
  return GetTaxonomyCategoryChildrenResponseChildrenFromJSONTyped(json, false);
}

export function GetTaxonomyCategoryChildrenResponseChildrenFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxonomyCategoryChildrenResponseChildren {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'leaf': json['leaf'],
    'parentId': !exists(json, 'parentId') ? undefined : json['parentId'],
    'path': !exists(json, 'path') ? undefined : json['path'],
  };
}

export function GetTaxonomyCategoryChildrenResponseChildrenToJSON(value?: GetTaxonomyCategoryChildrenResponseChildren | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'leaf': value.leaf,
    'parentId': value.parentId,
    'path': value.path,
  };
}

