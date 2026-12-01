import { exists, mapValues } from '../../runtime.ts';
/**
 * What the file's headers fed, and what nothing read.
 */
export interface CreateImportCompetitorResponseColumns {
  mapped: { [key: string]: any; };
  linkHeaders: Array<string>;
  unmapped: Array<string>;
}

export function CreateImportCompetitorResponseColumnsFromJSON(json: any): CreateImportCompetitorResponseColumns {
  return CreateImportCompetitorResponseColumnsFromJSONTyped(json, false);
}

export function CreateImportCompetitorResponseColumnsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateImportCompetitorResponseColumns {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mapped': json['mapped'],
    'linkHeaders': json['linkHeaders'],
    'unmapped': json['unmapped'],
  };
}

export function CreateImportCompetitorResponseColumnsToJSON(value?: CreateImportCompetitorResponseColumns | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mapped': value.mapped,
    'linkHeaders': value.linkHeaders,
    'unmapped': value.unmapped,
  };
}

