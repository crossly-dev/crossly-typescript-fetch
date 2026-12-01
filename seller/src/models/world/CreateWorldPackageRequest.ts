import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPackageRequestFrom,
  CreateWorldPackageRequestFromFromJSON,
  CreateWorldPackageRequestFromFromJSONTyped,
  CreateWorldPackageRequestFromToJSON,
} from './CreateWorldPackageRequestFrom.ts';

export interface CreateWorldPackageRequest {
  name: string;
  description?: string;
  notes?: string;
  node?: any | null;
  from?: CreateWorldPackageRequestFrom;
}

export function CreateWorldPackageRequestFromJSON(json: any): CreateWorldPackageRequest {
  return CreateWorldPackageRequestFromJSONTyped(json, false);
}

export function CreateWorldPackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'node': !exists(json, 'node') ? undefined : json['node'],
    'from': !exists(json, 'from') ? undefined : CreateWorldPackageRequestFromFromJSON(json['from']),
  };
}

export function CreateWorldPackageRequestToJSON(value?: CreateWorldPackageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'notes': value.notes,
    'node': value.node,
    'from': CreateWorldPackageRequestFromToJSON(value.from),
  };
}

