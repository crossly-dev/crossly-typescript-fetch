import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLoyaltyAirdropPrepareResponseDataOneOfTxs,
  CreateLoyaltyAirdropPrepareResponseDataOneOfTxsFromJSON,
  CreateLoyaltyAirdropPrepareResponseDataOneOfTxsFromJSONTyped,
  CreateLoyaltyAirdropPrepareResponseDataOneOfTxsToJSON,
} from './CreateLoyaltyAirdropPrepareResponseDataOneOfTxs.ts';

export interface CreateLoyaltyAirdropPrepareResponseData {
  chain: string;
  from: string;
  txs?: Array<CreateLoyaltyAirdropPrepareResponseDataOneOfTxs>;
  lastValidBlockHeight?: number;
  id: string;
  recipient: string;
  quantity: number;
  to?: string | null;
  data?: string;
}

export function CreateLoyaltyAirdropPrepareResponseDataFromJSON(json: any): CreateLoyaltyAirdropPrepareResponseData {
  return CreateLoyaltyAirdropPrepareResponseDataFromJSONTyped(json, false);
}

export function CreateLoyaltyAirdropPrepareResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyAirdropPrepareResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'from': json['from'],
    'txs': !exists(json, 'txs') ? undefined : ((json['txs'] as Array<any>).map(CreateLoyaltyAirdropPrepareResponseDataOneOfTxsFromJSON)),
    'lastValidBlockHeight': !exists(json, 'lastValidBlockHeight') ? undefined : json['lastValidBlockHeight'],
    'id': json['id'],
    'recipient': json['recipient'],
    'quantity': json['quantity'],
    'to': !exists(json, 'to') ? undefined : json['to'],
    'data': !exists(json, 'data') ? undefined : json['data'],
  };
}

export function CreateLoyaltyAirdropPrepareResponseDataToJSON(value?: CreateLoyaltyAirdropPrepareResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'from': value.from,
    'txs': value.txs === undefined ? undefined : ((value.txs as Array<any>).map(CreateLoyaltyAirdropPrepareResponseDataOneOfTxsToJSON)),
    'lastValidBlockHeight': value.lastValidBlockHeight,
    'id': value.id,
    'recipient': value.recipient,
    'quantity': value.quantity,
    'to': value.to,
    'data': value.data,
  };
}

