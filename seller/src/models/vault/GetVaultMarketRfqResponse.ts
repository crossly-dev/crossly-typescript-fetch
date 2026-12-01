import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketMmLpResponseKey,
  CreateVaultMarketMmLpResponseKeyFromJSON,
  CreateVaultMarketMmLpResponseKeyFromJSONTyped,
  CreateVaultMarketMmLpResponseKeyToJSON,
} from './CreateVaultMarketMmLpResponseKey.ts';
import {
  CreateVaultMarketRfqRespondResponse,
  CreateVaultMarketRfqRespondResponseFromJSON,
  CreateVaultMarketRfqRespondResponseFromJSONTyped,
  CreateVaultMarketRfqRespondResponseToJSON,
} from './CreateVaultMarketRfqRespondResponse.ts';

export interface GetVaultMarketRfqResponse {
  responses: Array<CreateVaultMarketRfqRespondResponse>;
  limitCents?: number | null;
  funding?: string | null;
  blockId?: string | null;
  failReason?: string | null;
  id: string;
  bookKey: string;
  key?: CreateVaultMarketMmLpResponseKey | null;
  side: GetVaultMarketRfqResponseSideEnum;
  quantity: number;
  status: string;
  expiresAt: string;
  createdAt: string;
  closedAt?: string | null;
}

export enum GetVaultMarketRfqResponseSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function GetVaultMarketRfqResponseFromJSON(json: any): GetVaultMarketRfqResponse {
  return GetVaultMarketRfqResponseFromJSONTyped(json, false);
}

export function GetVaultMarketRfqResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRfqResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'responses': ((json['responses'] as Array<any>).map(CreateVaultMarketRfqRespondResponseFromJSON)),
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'funding': !exists(json, 'funding') ? undefined : json['funding'],
    'blockId': !exists(json, 'blockId') ? undefined : json['blockId'],
    'failReason': !exists(json, 'failReason') ? undefined : json['failReason'],
    'id': json['id'],
    'bookKey': json['bookKey'],
    'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
    'side': json['side'],
    'quantity': json['quantity'],
    'status': json['status'],
    'expiresAt': json['expiresAt'],
    'createdAt': json['createdAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
  };
}

export function GetVaultMarketRfqResponseToJSON(value?: GetVaultMarketRfqResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'responses': ((value.responses as Array<any>).map(CreateVaultMarketRfqRespondResponseToJSON)),
    'limitCents': value.limitCents,
    'funding': value.funding,
    'blockId': value.blockId,
    'failReason': value.failReason,
    'id': value.id,
    'bookKey': value.bookKey,
    'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
    'side': value.side,
    'quantity': value.quantity,
    'status': value.status,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
    'closedAt': value.closedAt,
  };
}

