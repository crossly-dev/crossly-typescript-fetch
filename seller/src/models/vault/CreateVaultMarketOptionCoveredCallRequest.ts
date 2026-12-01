import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionCoveredCallRequest {
  vaultItemId: string;
  contractId: string;
  quantity?: number;
  quoteMode?: CreateVaultMarketOptionCoveredCallRequestQuoteModeEnum;
  priceCents?: number;
  iv?: number;
  tif?: CreateVaultMarketOptionCoveredCallRequestTifEnum;
  expiresAt?: string | null;
  termsVersion?: string | null;
}

export enum CreateVaultMarketOptionCoveredCallRequestQuoteModeEnum {
  Price = 'price',
  Iv = 'iv'
}/**
*/
export enum CreateVaultMarketOptionCoveredCallRequestTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc'
}

export function CreateVaultMarketOptionCoveredCallRequestFromJSON(json: any): CreateVaultMarketOptionCoveredCallRequest {
  return CreateVaultMarketOptionCoveredCallRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionCoveredCallRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionCoveredCallRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'contractId': json['contractId'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'quoteMode': !exists(json, 'quoteMode') ? undefined : json['quoteMode'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'iv': !exists(json, 'iv') ? undefined : json['iv'],
    'tif': !exists(json, 'tif') ? undefined : json['tif'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
  };
}

export function CreateVaultMarketOptionCoveredCallRequestToJSON(value?: CreateVaultMarketOptionCoveredCallRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'contractId': value.contractId,
    'quantity': value.quantity,
    'quoteMode': value.quoteMode,
    'priceCents': value.priceCents,
    'iv': value.iv,
    'tif': value.tif,
    'expiresAt': value.expiresAt,
    'termsVersion': value.termsVersion,
  };
}

