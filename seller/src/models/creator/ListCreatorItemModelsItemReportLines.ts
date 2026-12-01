import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorItemModelsItemReportLines {
  key: string;
  label: string;
  /**
   * 'any' = a per-file limit that applies everywhere.
   */
  tier: ListCreatorItemModelsItemReportLinesTierEnum;
  value: number;
  limit: number;
  pass: boolean;
  unit: ListCreatorItemModelsItemReportLinesUnitEnum;
}

export enum ListCreatorItemModelsItemReportLinesTierEnum {
  Desktop = 'desktop',
  Phone = 'phone',
  Any = 'any'
}/**
*/
export enum ListCreatorItemModelsItemReportLinesUnitEnum {
  Count = 'count',
  Bytes = 'bytes',
  Triangles = 'triangles',
  DrawCalls = 'draw calls',
  Px = 'px',
  Bones = 'bones'
}

export function ListCreatorItemModelsItemReportLinesFromJSON(json: any): ListCreatorItemModelsItemReportLines {
  return ListCreatorItemModelsItemReportLinesFromJSONTyped(json, false);
}

export function ListCreatorItemModelsItemReportLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemModelsItemReportLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'tier': json['tier'],
    'value': json['value'],
    'limit': json['limit'],
    'pass': json['pass'],
    'unit': json['unit'],
  };
}

export function ListCreatorItemModelsItemReportLinesToJSON(value?: ListCreatorItemModelsItemReportLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'tier': value.tier,
    'value': value.value,
    'limit': value.limit,
    'pass': value.pass,
    'unit': value.unit,
  };
}

