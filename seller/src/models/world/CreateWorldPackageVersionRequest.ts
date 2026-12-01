import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPackageRequestFrom,
  CreateWorldPackageRequestFromFromJSON,
  CreateWorldPackageRequestFromFromJSONTyped,
  CreateWorldPackageRequestFromToJSON,
} from './CreateWorldPackageRequestFrom.ts';

export interface CreateWorldPackageVersionRequest {
  notes?: string;
  node?: any | null;
  from?: CreateWorldPackageRequestFrom;
}

export function CreateWorldPackageVersionRequestFromJSON(json: any): CreateWorldPackageVersionRequest {
  return CreateWorldPackageVersionRequestFromJSONTyped(json, false);
}

export function CreateWorldPackageVersionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageVersionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'node': !exists(json, 'node') ? undefined : json['node'],
    'from': !exists(json, 'from') ? undefined : CreateWorldPackageRequestFromFromJSON(json['from']),
  };
}

export function CreateWorldPackageVersionRequestToJSON(value?: CreateWorldPackageVersionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'notes': value.notes,
    'node': value.node,
    'from': CreateWorldPackageRequestFromToJSON(value.from),
  };
}

