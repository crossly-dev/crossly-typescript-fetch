import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceCheckResponseDataBudgets {
  instances: number;
  parts: number;
  meshParts: number;
  tris: number;
  draws: number;
  lights: number;
  scripts: number;
  sounds: number;
  guiObjects: number;
  /**
   * TerrainChunks (their triangles and region draws are in tris/draws).
   */
  terrainChunks?: number | null;
}

export function CreateWorldExperiencePlaceCheckResponseDataBudgetsFromJSON(json: any): CreateWorldExperiencePlaceCheckResponseDataBudgets {
  return CreateWorldExperiencePlaceCheckResponseDataBudgetsFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCheckResponseDataBudgetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCheckResponseDataBudgets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'instances': json['instances'],
    'parts': json['parts'],
    'meshParts': json['meshParts'],
    'tris': json['tris'],
    'draws': json['draws'],
    'lights': json['lights'],
    'scripts': json['scripts'],
    'sounds': json['sounds'],
    'guiObjects': json['guiObjects'],
    'terrainChunks': !exists(json, 'terrainChunks') ? undefined : json['terrainChunks'],
  };
}

export function CreateWorldExperiencePlaceCheckResponseDataBudgetsToJSON(value?: CreateWorldExperiencePlaceCheckResponseDataBudgets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'instances': value.instances,
    'parts': value.parts,
    'meshParts': value.meshParts,
    'tris': value.tris,
    'draws': value.draws,
    'lights': value.lights,
    'scripts': value.scripts,
    'sounds': value.sounds,
    'guiObjects': value.guiObjects,
    'terrainChunks': value.terrainChunks,
  };
}

