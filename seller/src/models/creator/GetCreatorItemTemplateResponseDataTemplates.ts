import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorItemTemplateResponseDataTemplates {
  key: string;
  name: string;
  model: string;
  meshProfile: string;
  slot: GetCreatorItemTemplateResponseDataTemplatesSlotEnum;
  /**
   * Recolourable panels: the model's material names, in the order the editor lists them.
   */
  panels: Array<string>;
  /**
   * Default colour per panel (the template's own look).
   */
  defaults: { [key: string]: any; };
  /**
   * Measured cost of the full-detail model.
   */
  triangles: number;
  drawCalls: number;
  joints: number;
  bytes: number;
  /**
   * Triangles of the `_lod` copy phones draw, when the model has one.
   */
  lodTriangles?: number | null;
  /**
   * Footwear is drawn twice (one per foot).
   */
  pair?: boolean | null;
}

export enum GetCreatorItemTemplateResponseDataTemplatesSlotEnum {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}

export function GetCreatorItemTemplateResponseDataTemplatesFromJSON(json: any): GetCreatorItemTemplateResponseDataTemplates {
  return GetCreatorItemTemplateResponseDataTemplatesFromJSONTyped(json, false);
}

export function GetCreatorItemTemplateResponseDataTemplatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorItemTemplateResponseDataTemplates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'name': json['name'],
    'model': json['model'],
    'meshProfile': json['meshProfile'],
    'slot': json['slot'],
    'panels': json['panels'],
    'defaults': json['defaults'],
    'triangles': json['triangles'],
    'drawCalls': json['drawCalls'],
    'joints': json['joints'],
    'bytes': json['bytes'],
    'lodTriangles': !exists(json, 'lodTriangles') ? undefined : json['lodTriangles'],
    'pair': !exists(json, 'pair') ? undefined : json['pair'],
  };
}

export function GetCreatorItemTemplateResponseDataTemplatesToJSON(value?: GetCreatorItemTemplateResponseDataTemplates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'name': value.name,
    'model': value.model,
    'meshProfile': value.meshProfile,
    'slot': value.slot,
    'panels': value.panels,
    'defaults': value.defaults,
    'triangles': value.triangles,
    'drawCalls': value.drawCalls,
    'joints': value.joints,
    'bytes': value.bytes,
    'lodTriangles': value.lodTriangles,
    'pair': value.pair,
  };
}

