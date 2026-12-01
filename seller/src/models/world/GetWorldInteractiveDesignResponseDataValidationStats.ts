import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldInteractiveDesignResponseDataValidationStats {
  bytes: number;
  elements: number;
  scripts: number;
  assets: Array<string>;
}

export function GetWorldInteractiveDesignResponseDataValidationStatsFromJSON(json: any): GetWorldInteractiveDesignResponseDataValidationStats {
  return GetWorldInteractiveDesignResponseDataValidationStatsFromJSONTyped(json, false);
}

export function GetWorldInteractiveDesignResponseDataValidationStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldInteractiveDesignResponseDataValidationStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bytes': json['bytes'],
    'elements': json['elements'],
    'scripts': json['scripts'],
    'assets': json['assets'],
  };
}

export function GetWorldInteractiveDesignResponseDataValidationStatsToJSON(value?: GetWorldInteractiveDesignResponseDataValidationStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bytes': value.bytes,
    'elements': value.elements,
    'scripts': value.scripts,
    'assets': value.assets,
  };
}

