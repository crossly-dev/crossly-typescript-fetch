import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionStrategyPreviewResponseUnderlying {
  ref: string;
  kind: CreateVaultMarketOptionStrategyPreviewResponseUnderlyingKindEnum;
  name: string;
  spotCents: number;
}

export enum CreateVaultMarketOptionStrategyPreviewResponseUnderlyingKindEnum {
  Key = 'key',
  Share = 'share',
  Index = 'index'
}

export function CreateVaultMarketOptionStrategyPreviewResponseUnderlyingFromJSON(json: any): CreateVaultMarketOptionStrategyPreviewResponseUnderlying {
  return CreateVaultMarketOptionStrategyPreviewResponseUnderlyingFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionStrategyPreviewResponseUnderlyingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionStrategyPreviewResponseUnderlying {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': json['ref'],
    'kind': json['kind'],
    'name': json['name'],
    'spotCents': json['spotCents'],
  };
}

export function CreateVaultMarketOptionStrategyPreviewResponseUnderlyingToJSON(value?: CreateVaultMarketOptionStrategyPreviewResponseUnderlying | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
    'kind': value.kind,
    'name': value.name,
    'spotCents': value.spotCents,
  };
}

