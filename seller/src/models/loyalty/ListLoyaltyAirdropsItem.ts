import { exists, mapValues } from '../../runtime.ts';
export interface ListLoyaltyAirdropsItem {
  id: string;
  grantId: string;
  buyerUserId: string;
  buyerName?: string | null;
  collectionId: string;
  quantity: number;
  status: ListLoyaltyAirdropsItemStatusEnum;
  chain?: string | null;
  recipient?: string | null;
  launchId?: string | null;
  txHash?: string | null;
  signatures: Array<string>;
  attempts: number;
  checks: number;
  error?: string | null;
  createdAt: string;
  submittedAt?: string | null;
  sentAt?: string | null;
}

export enum ListLoyaltyAirdropsItemStatusEnum {
  Cancelled = 'cancelled',
  Sent = 'sent',
  Failed = 'failed',
  Queued = 'queued',
  Submitted = 'submitted'
}

export function ListLoyaltyAirdropsItemFromJSON(json: any): ListLoyaltyAirdropsItem {
  return ListLoyaltyAirdropsItemFromJSONTyped(json, false);
}

export function ListLoyaltyAirdropsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyAirdropsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'grantId': json['grantId'],
    'buyerUserId': json['buyerUserId'],
    'buyerName': !exists(json, 'buyerName') ? undefined : json['buyerName'],
    'collectionId': json['collectionId'],
    'quantity': json['quantity'],
    'status': json['status'],
    'chain': !exists(json, 'chain') ? undefined : json['chain'],
    'recipient': !exists(json, 'recipient') ? undefined : json['recipient'],
    'launchId': !exists(json, 'launchId') ? undefined : json['launchId'],
    'txHash': !exists(json, 'txHash') ? undefined : json['txHash'],
    'signatures': json['signatures'],
    'attempts': json['attempts'],
    'checks': json['checks'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'createdAt': json['createdAt'],
    'submittedAt': !exists(json, 'submittedAt') ? undefined : json['submittedAt'],
    'sentAt': !exists(json, 'sentAt') ? undefined : json['sentAt'],
  };
}

export function ListLoyaltyAirdropsItemToJSON(value?: ListLoyaltyAirdropsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'grantId': value.grantId,
    'buyerUserId': value.buyerUserId,
    'buyerName': value.buyerName,
    'collectionId': value.collectionId,
    'quantity': value.quantity,
    'status': value.status,
    'chain': value.chain,
    'recipient': value.recipient,
    'launchId': value.launchId,
    'txHash': value.txHash,
    'signatures': value.signatures,
    'attempts': value.attempts,
    'checks': value.checks,
    'error': value.error,
    'createdAt': value.createdAt,
    'submittedAt': value.submittedAt,
    'sentAt': value.sentAt,
  };
}

