import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketTodMyClaimDocumentResponse {
  id: string;
  kind: CreateVaultMarketTodMyClaimDocumentResponseKindEnum;
  label: string;
  filename: string;
  bytes: number;
}

export enum CreateVaultMarketTodMyClaimDocumentResponseKindEnum {
  Other = 'other',
  DeathCertificate = 'death_certificate',
  Letters = 'letters',
  Will = 'will',
  IdDocument = 'id_document'
}

export function CreateVaultMarketTodMyClaimDocumentResponseFromJSON(json: any): CreateVaultMarketTodMyClaimDocumentResponse {
  return CreateVaultMarketTodMyClaimDocumentResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketTodMyClaimDocumentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketTodMyClaimDocumentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'label': json['label'],
    'filename': json['filename'],
    'bytes': json['bytes'],
  };
}

export function CreateVaultMarketTodMyClaimDocumentResponseToJSON(value?: CreateVaultMarketTodMyClaimDocumentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'label': value.label,
    'filename': value.filename,
    'bytes': value.bytes,
  };
}

