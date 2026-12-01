import { exists, mapValues } from '../../runtime.ts';
export interface CreateMagicScanResponseMatchReferenceIdentifier {
  namespace: string;
  value: string;
}

export function CreateMagicScanResponseMatchReferenceIdentifierFromJSON(json: any): CreateMagicScanResponseMatchReferenceIdentifier {
  return CreateMagicScanResponseMatchReferenceIdentifierFromJSONTyped(json, false);
}

export function CreateMagicScanResponseMatchReferenceIdentifierFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanResponseMatchReferenceIdentifier {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'namespace': json['namespace'],
    'value': json['value'],
  };
}

export function CreateMagicScanResponseMatchReferenceIdentifierToJSON(value?: CreateMagicScanResponseMatchReferenceIdentifier | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'namespace': value.namespace,
    'value': value.value,
  };
}

