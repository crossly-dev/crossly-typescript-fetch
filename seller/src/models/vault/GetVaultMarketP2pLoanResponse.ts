import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketP2pLoanResponseAuction,
  GetVaultMarketP2pLoanResponseAuctionFromJSON,
  GetVaultMarketP2pLoanResponseAuctionFromJSONTyped,
  GetVaultMarketP2pLoanResponseAuctionToJSON,
} from './GetVaultMarketP2pLoanResponseAuction.ts';
import {
  GetVaultMarketP2pLoanResponseEvents,
  GetVaultMarketP2pLoanResponseEventsFromJSON,
  GetVaultMarketP2pLoanResponseEventsFromJSONTyped,
  GetVaultMarketP2pLoanResponseEventsToJSON,
} from './GetVaultMarketP2pLoanResponseEvents.ts';
import {
  GetVaultMarketP2pLoanResponseOwed,
  GetVaultMarketP2pLoanResponseOwedFromJSON,
  GetVaultMarketP2pLoanResponseOwedFromJSONTyped,
  GetVaultMarketP2pLoanResponseOwedToJSON,
} from './GetVaultMarketP2pLoanResponseOwed.ts';

export interface GetVaultMarketP2pLoanResponse {
  events: Array<GetVaultMarketP2pLoanResponseEvents>;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  id: string;
  role: GetVaultMarketP2pLoanResponseRoleEnum;
  status: GetVaultMarketP2pLoanResponseStatusEnum;
  closeReason?: string | null;
  bookKey: string;
  vaultItemId: string;
  principalCents: number;
  aprBps: number;
  dailyInterestCents: number;
  owed?: GetVaultMarketP2pLoanResponseOwed | null;
  payoffCents?: number | null;
  interestPaidCents: number;
  principalRepaidCents: number;
  minRepayCents?: number | null;
  startedAt?: string | null;
  closedAt?: string | null;
  createdAt: string;
  auction?: GetVaultMarketP2pLoanResponseAuction | null;
  refiAuction?: GetVaultMarketP2pLoanResponseAuction | null;
  refinancedFromLoanId?: string | null;
  refinancedToLoanId?: string | null;
  markCents?: number | null;
  markQuality?: string | null;
  ltvBps?: number | null;
}

export enum GetVaultMarketP2pLoanResponseRoleEnum {
  Viewer = 'viewer',
  Borrower = 'borrower',
  Lender = 'lender'
}/**
*/
export enum GetVaultMarketP2pLoanResponseStatusEnum {
  Active = 'active',
  Cancelled = 'cancelled',
  Funding = 'funding',
  Auction = 'auction',
  Repaid = 'repaid',
  Foreclosed = 'foreclosed',
  Repaying = 'repaying',
  Refinancing = 'refinancing',
  RefiPending = 'refi_pending',
  Refinanced = 'refinanced'
}

export function GetVaultMarketP2pLoanResponseFromJSON(json: any): GetVaultMarketP2pLoanResponse {
  return GetVaultMarketP2pLoanResponseFromJSONTyped(json, false);
}

export function GetVaultMarketP2pLoanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pLoanResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'events': ((json['events'] as Array<any>).map(GetVaultMarketP2pLoanResponseEventsFromJSON)),
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'id': json['id'],
    'role': json['role'],
    'status': json['status'],
    'closeReason': !exists(json, 'closeReason') ? undefined : json['closeReason'],
    'bookKey': json['bookKey'],
    'vaultItemId': json['vaultItemId'],
    'principalCents': json['principalCents'],
    'aprBps': json['aprBps'],
    'dailyInterestCents': json['dailyInterestCents'],
    'owed': !exists(json, 'owed') ? undefined : GetVaultMarketP2pLoanResponseOwedFromJSON(json['owed']),
    'payoffCents': !exists(json, 'payoffCents') ? undefined : json['payoffCents'],
    'interestPaidCents': json['interestPaidCents'],
    'principalRepaidCents': json['principalRepaidCents'],
    'minRepayCents': !exists(json, 'minRepayCents') ? undefined : json['minRepayCents'],
    'startedAt': !exists(json, 'startedAt') ? undefined : json['startedAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
    'createdAt': json['createdAt'],
    'auction': !exists(json, 'auction') ? undefined : GetVaultMarketP2pLoanResponseAuctionFromJSON(json['auction']),
    'refiAuction': !exists(json, 'refiAuction') ? undefined : GetVaultMarketP2pLoanResponseAuctionFromJSON(json['refiAuction']),
    'refinancedFromLoanId': !exists(json, 'refinancedFromLoanId') ? undefined : json['refinancedFromLoanId'],
    'refinancedToLoanId': !exists(json, 'refinancedToLoanId') ? undefined : json['refinancedToLoanId'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markQuality': !exists(json, 'markQuality') ? undefined : json['markQuality'],
    'ltvBps': !exists(json, 'ltvBps') ? undefined : json['ltvBps'],
  };
}

export function GetVaultMarketP2pLoanResponseToJSON(value?: GetVaultMarketP2pLoanResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'events': ((value.events as Array<any>).map(GetVaultMarketP2pLoanResponseEventsToJSON)),
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'id': value.id,
    'role': value.role,
    'status': value.status,
    'closeReason': value.closeReason,
    'bookKey': value.bookKey,
    'vaultItemId': value.vaultItemId,
    'principalCents': value.principalCents,
    'aprBps': value.aprBps,
    'dailyInterestCents': value.dailyInterestCents,
    'owed': GetVaultMarketP2pLoanResponseOwedToJSON(value.owed),
    'payoffCents': value.payoffCents,
    'interestPaidCents': value.interestPaidCents,
    'principalRepaidCents': value.principalRepaidCents,
    'minRepayCents': value.minRepayCents,
    'startedAt': value.startedAt,
    'closedAt': value.closedAt,
    'createdAt': value.createdAt,
    'auction': GetVaultMarketP2pLoanResponseAuctionToJSON(value.auction),
    'refiAuction': GetVaultMarketP2pLoanResponseAuctionToJSON(value.refiAuction),
    'refinancedFromLoanId': value.refinancedFromLoanId,
    'refinancedToLoanId': value.refinancedToLoanId,
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'ltvBps': value.ltvBps,
  };
}

