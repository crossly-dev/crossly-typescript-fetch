import { exists, mapValues } from '../../runtime.ts';
import {
  AccountIdLabel,
  AccountIdLabelFromJSON,
  AccountIdLabelFromJSONTyped,
  AccountIdLabelToJSON,
} from '../common/AccountIdLabel.ts';

export interface GetVaultMarketConfirmationResponse {
  tradeId: string;
  at: string;
  bookKey: string;
  title: string;
  side: GetVaultMarketConfirmationResponseSideEnum;
  priceCents: number;
  feeCents: number;
  netCents: number;
  liquidity?: string | null;
  orderId?: string | null;
  vaultItemId?: string | null;
  receiptNo?: string | null;
  status: string;
  venue: string;
  account: AccountIdLabel;
}

export enum GetVaultMarketConfirmationResponseSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function GetVaultMarketConfirmationResponseFromJSON(json: any): GetVaultMarketConfirmationResponse {
  return GetVaultMarketConfirmationResponseFromJSONTyped(json, false);
}

export function GetVaultMarketConfirmationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketConfirmationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tradeId': json['tradeId'],
    'at': json['at'],
    'bookKey': json['bookKey'],
    'title': json['title'],
    'side': json['side'],
    'priceCents': json['priceCents'],
    'feeCents': json['feeCents'],
    'netCents': json['netCents'],
    'liquidity': !exists(json, 'liquidity') ? undefined : json['liquidity'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'vaultItemId': !exists(json, 'vaultItemId') ? undefined : json['vaultItemId'],
    'receiptNo': !exists(json, 'receiptNo') ? undefined : json['receiptNo'],
    'status': json['status'],
    'venue': json['venue'],
    'account': AccountIdLabelFromJSON(json['account']),
  };
}

export function GetVaultMarketConfirmationResponseToJSON(value?: GetVaultMarketConfirmationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tradeId': value.tradeId,
    'at': value.at,
    'bookKey': value.bookKey,
    'title': value.title,
    'side': value.side,
    'priceCents': value.priceCents,
    'feeCents': value.feeCents,
    'netCents': value.netCents,
    'liquidity': value.liquidity,
    'orderId': value.orderId,
    'vaultItemId': value.vaultItemId,
    'receiptNo': value.receiptNo,
    'status': value.status,
    'venue': value.venue,
    'account': AccountIdLabelToJSON(value.account),
  };
}

