import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorItemModelsItemReportMeshes {
  name: string;
  triangles: number;
}

export function ListCreatorItemModelsItemReportMeshesFromJSON(json: any): ListCreatorItemModelsItemReportMeshes {
  return ListCreatorItemModelsItemReportMeshesFromJSONTyped(json, false);
}

export function ListCreatorItemModelsItemReportMeshesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemModelsItemReportMeshes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'triangles': json['triangles'],
  };
}

export function ListCreatorItemModelsItemReportMeshesToJSON(value?: ListCreatorItemModelsItemReportMeshes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'triangles': value.triangles,
  };
}

