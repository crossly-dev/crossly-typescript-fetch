import { exists, mapValues } from '../../runtime.ts';
export interface CreateMeTemplateImportResponse {
  imported: number;
  skipped: number;
  ids: Array<string>;
}

export function CreateMeTemplateImportResponseFromJSON(json: any): CreateMeTemplateImportResponse {
  return CreateMeTemplateImportResponseFromJSONTyped(json, false);
}

export function CreateMeTemplateImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'imported': json['imported'],
    'skipped': json['skipped'],
    'ids': json['ids'],
  };
}

export function CreateMeTemplateImportResponseToJSON(value?: CreateMeTemplateImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'imported': value.imported,
    'skipped': value.skipped,
    'ids': value.ids,
  };
}

