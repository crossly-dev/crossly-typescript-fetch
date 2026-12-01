import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketEntityRequest {
  legalName: string;
  entityType: CreateVaultMarketEntityRequestEntityTypeEnum;
  jurisdiction: string;
  lei?: string | null;
  taxClassification?: string | null;
}

export enum CreateVaultMarketEntityRequestEntityTypeEnum {
  Llc = 'llc',
  Lp = 'lp',
  Corp = 'corp',
  Trust = 'trust',
  Spv = 'spv'
}

export function CreateVaultMarketEntityRequestFromJSON(json: any): CreateVaultMarketEntityRequest {
  return CreateVaultMarketEntityRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketEntityRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'legalName': json['legalName'],
    'entityType': json['entityType'],
    'jurisdiction': json['jurisdiction'],
    'lei': !exists(json, 'lei') ? undefined : json['lei'],
    'taxClassification': !exists(json, 'taxClassification') ? undefined : json['taxClassification'],
  };
}

export function CreateVaultMarketEntityRequestToJSON(value?: CreateVaultMarketEntityRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'legalName': value.legalName,
    'entityType': value.entityType,
    'jurisdiction': value.jurisdiction,
    'lei': value.lei,
    'taxClassification': value.taxClassification,
  };
}

