import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorImportRequest {
  manifest: string;
  texts?: { [key: string]: any; };
  paths?: Array<string>;
}

export function CreateCreatorImportRequestFromJSON(json: any): CreateCreatorImportRequest {
  return CreateCreatorImportRequestFromJSONTyped(json, false);
}

export function CreateCreatorImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorImportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'manifest': json['manifest'],
    'texts': !exists(json, 'texts') ? undefined : json['texts'],
    'paths': !exists(json, 'paths') ? undefined : json['paths'],
  };
}

export function CreateCreatorImportRequestToJSON(value?: CreateCreatorImportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'manifest': value.manifest,
    'texts': value.texts,
    'paths': value.paths,
  };
}

