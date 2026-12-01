import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticProgramResponseDataKpis {
  id: string;
  label: string;
  /**
   * null = not known (never 0 standing in for "no data").
   */
  value?: number | null;
  unit: GetAnalyticProgramResponseDataKpisUnitEnum;
  /**
   * One short line under the number.
   */
  note?: string | null;
}

export enum GetAnalyticProgramResponseDataKpisUnitEnum {
  Days = 'days',
  Count = 'count',
  Rate = 'rate',
  Cents = 'cents',
  Ratio = 'ratio'
}

export function GetAnalyticProgramResponseDataKpisFromJSON(json: any): GetAnalyticProgramResponseDataKpis {
  return GetAnalyticProgramResponseDataKpisFromJSONTyped(json, false);
}

export function GetAnalyticProgramResponseDataKpisFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataKpis {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'unit': json['unit'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function GetAnalyticProgramResponseDataKpisToJSON(value?: GetAnalyticProgramResponseDataKpis | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'value': value.value,
    'unit': value.unit,
    'note': value.note,
  };
}

