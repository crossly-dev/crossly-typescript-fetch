import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPackageToolboxRequest {
  priceCents?: number;
  tags?: Array<string>;
  notes?: string;
}

export function CreateWorldPackageToolboxRequestFromJSON(json: any): CreateWorldPackageToolboxRequest {
  return CreateWorldPackageToolboxRequestFromJSONTyped(json, false);
}

export function CreateWorldPackageToolboxRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageToolboxRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
  };
}

export function CreateWorldPackageToolboxRequestToJSON(value?: CreateWorldPackageToolboxRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceCents': value.priceCents,
    'tags': value.tags,
    'notes': value.notes,
  };
}

