import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultReceiptTokenConfirmResponseToken {
  id: string;
  vaultItemId: string;
  receiptNo: string;
  status: CreateVaultReceiptTokenConfirmResponseTokenStatusEnum;
  statusText: string;
  frozen: boolean;
  wallet: string;
  holder?: string | null;
  mint: string;
  tokenAccount: string;
  programId: string;
  cluster: string;
  explorerUrl: string;
  mintSignature?: string | null;
  burnSignature?: string | null;
  burnReason?: string | null;
  conflictReason?: string | null;
  termsVersion: string;
  mine: boolean;
  createdAt: string;
  liveAt?: string | null;
  closedAt?: string | null;
}

export enum CreateVaultReceiptTokenConfirmResponseTokenStatusEnum {
  Expired = 'expired',
  Live = 'live',
  Pending = 'pending',
  Conflict = 'conflict',
  Frozen = 'frozen',
  Burned = 'burned'
}

export function CreateVaultReceiptTokenConfirmResponseTokenFromJSON(json: any): CreateVaultReceiptTokenConfirmResponseToken {
  return CreateVaultReceiptTokenConfirmResponseTokenFromJSONTyped(json, false);
}

export function CreateVaultReceiptTokenConfirmResponseTokenFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultReceiptTokenConfirmResponseToken {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'vaultItemId': json['vaultItemId'],
    'receiptNo': json['receiptNo'],
    'status': json['status'],
    'statusText': json['statusText'],
    'frozen': json['frozen'],
    'wallet': json['wallet'],
    'holder': !exists(json, 'holder') ? undefined : json['holder'],
    'mint': json['mint'],
    'tokenAccount': json['tokenAccount'],
    'programId': json['programId'],
    'cluster': json['cluster'],
    'explorerUrl': json['explorerUrl'],
    'mintSignature': !exists(json, 'mintSignature') ? undefined : json['mintSignature'],
    'burnSignature': !exists(json, 'burnSignature') ? undefined : json['burnSignature'],
    'burnReason': !exists(json, 'burnReason') ? undefined : json['burnReason'],
    'conflictReason': !exists(json, 'conflictReason') ? undefined : json['conflictReason'],
    'termsVersion': json['termsVersion'],
    'mine': json['mine'],
    'createdAt': json['createdAt'],
    'liveAt': !exists(json, 'liveAt') ? undefined : json['liveAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
  };
}

export function CreateVaultReceiptTokenConfirmResponseTokenToJSON(value?: CreateVaultReceiptTokenConfirmResponseToken | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'vaultItemId': value.vaultItemId,
    'receiptNo': value.receiptNo,
    'status': value.status,
    'statusText': value.statusText,
    'frozen': value.frozen,
    'wallet': value.wallet,
    'holder': value.holder,
    'mint': value.mint,
    'tokenAccount': value.tokenAccount,
    'programId': value.programId,
    'cluster': value.cluster,
    'explorerUrl': value.explorerUrl,
    'mintSignature': value.mintSignature,
    'burnSignature': value.burnSignature,
    'burnReason': value.burnReason,
    'conflictReason': value.conflictReason,
    'termsVersion': value.termsVersion,
    'mine': value.mine,
    'createdAt': value.createdAt,
    'liveAt': value.liveAt,
    'closedAt': value.closedAt,
  };
}

