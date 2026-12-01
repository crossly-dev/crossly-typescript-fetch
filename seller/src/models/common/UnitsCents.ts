import { exists, mapValues } from '../../runtime.ts';
export interface UnitsCents {
  units: number;
  cents: number;
}

export function UnitsCentsFromJSON(json: any): UnitsCents {
  return UnitsCentsFromJSONTyped(json, false);
}

export function UnitsCentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UnitsCents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'units': json['units'],
    'cents': json['cents'],
  };
}

export function UnitsCentsToJSON(value?: UnitsCents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'units': value.units,
    'cents': value.cents,
  };
}

