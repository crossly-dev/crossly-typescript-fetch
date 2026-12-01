import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldInteractiveDesignSubmitResponseDataVersionReportStats {
  bytes: number;
  elements: number;
  scripts: number;
  assets: Array<string>;
}

export function CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsFromJSON(json: any): CreateWorldInteractiveDesignSubmitResponseDataVersionReportStats {
  return CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsFromJSONTyped(json, false);
}

export function CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignSubmitResponseDataVersionReportStats {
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

export function CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsToJSON(value?: CreateWorldInteractiveDesignSubmitResponseDataVersionReportStats | null): any {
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

