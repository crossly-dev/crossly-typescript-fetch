import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorItemModelsItemReportSummary {
  bytes: number;
  nodes: number;
  meshes: number;
  /**
   * Primitives = draw calls.
   */
  primitives: number;
  triangles: number;
  images: number;
  /**
   * Largest embedded image edge (PNG/JPEG headers), 0 when none could be read.
   */
  maxTextureEdge: number;
  animations: number;
  /**
   * Meshes above LOD_TRIANGLE_THRESHOLD.
   */
  heavyMeshes: number;
  /**
   * Anything outside the file (a URI) — refused by intake; reported here too.
   */
  externalUris: number;
}

export function ListCreatorItemModelsItemReportSummaryFromJSON(json: any): ListCreatorItemModelsItemReportSummary {
  return ListCreatorItemModelsItemReportSummaryFromJSONTyped(json, false);
}

export function ListCreatorItemModelsItemReportSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemModelsItemReportSummary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bytes': json['bytes'],
    'nodes': json['nodes'],
    'meshes': json['meshes'],
    'primitives': json['primitives'],
    'triangles': json['triangles'],
    'images': json['images'],
    'maxTextureEdge': json['maxTextureEdge'],
    'animations': json['animations'],
    'heavyMeshes': json['heavyMeshes'],
    'externalUris': json['externalUris'],
  };
}

export function ListCreatorItemModelsItemReportSummaryToJSON(value?: ListCreatorItemModelsItemReportSummary | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bytes': value.bytes,
    'nodes': value.nodes,
    'meshes': value.meshes,
    'primitives': value.primitives,
    'triangles': value.triangles,
    'images': value.images,
    'maxTextureEdge': value.maxTextureEdge,
    'animations': value.animations,
    'heavyMeshes': value.heavyMeshes,
    'externalUris': value.externalUris,
  };
}

