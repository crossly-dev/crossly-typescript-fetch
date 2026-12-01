import { exists, mapValues } from '../../runtime.ts';
export interface WorldStaffPostingResponseDataTarget {
  kind: string;
  id: string;
  slug: string;
  name: string;
}

export function WorldStaffPostingResponseDataTargetFromJSON(json: any): WorldStaffPostingResponseDataTarget {
  return WorldStaffPostingResponseDataTargetFromJSONTyped(json, false);
}

export function WorldStaffPostingResponseDataTargetFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponseDataTarget {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
    'slug': json['slug'],
    'name': json['name'],
  };
}

export function WorldStaffPostingResponseDataTargetToJSON(value?: WorldStaffPostingResponseDataTarget | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
    'slug': value.slug,
    'name': value.name,
  };
}

