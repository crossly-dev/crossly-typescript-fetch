import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingLinkResponseManagementAttention,
  CreateListingLinkResponseManagementAttentionFromJSON,
  CreateListingLinkResponseManagementAttentionFromJSONTyped,
  CreateListingLinkResponseManagementAttentionToJSON,
} from './CreateListingLinkResponseManagementAttention.ts';
import {
  CreateListingLinkResponseManagementManagingApp,
  CreateListingLinkResponseManagementManagingAppFromJSON,
  CreateListingLinkResponseManagementManagingAppFromJSONTyped,
  CreateListingLinkResponseManagementManagingAppToJSON,
} from './CreateListingLinkResponseManagementManagingApp.ts';

export interface GetListingManagementResponseData {
  origin: GetListingManagementResponseDataOriginEnum;
  managingApp: CreateListingLinkResponseManagementManagingApp;
  platform?: string | null;
  externalId?: string | null;
  channel?: GetListingManagementResponseDataChannelEnum;
  verification?: GetListingManagementResponseDataVerificationEnum;
  linkedAt?: string | null;
  /**
   * Charged ONLY on sales made on Crossly Shop; sales on eBay or any other
   * marketplace never carry an app fee. The seller's agreed revenue share on this
   * app's install (oauth_grants.agreed_rev_share_bps); 0 = none (free app, revoked grant).
   */
  crosslyShopFeeBps: number;
  /**
   * Commands the app has not completed yet (delist/update/relist).
   */
  openCommands: number;
  attention?: CreateListingLinkResponseManagementAttention | null;
}

export enum GetListingManagementResponseDataOriginEnum {
  Linked = 'linked',
  Created = 'created'
}/**
*/
export enum GetListingManagementResponseDataChannelEnum {
  Direct = 'direct',
  Relayed = 'relayed'
}/**
*/
export enum GetListingManagementResponseDataVerificationEnum {
  Verified = 'verified',
  Attested = 'attested',
  Mismatch = 'mismatch'
}

export function GetListingManagementResponseDataFromJSON(json: any): GetListingManagementResponseData {
  return GetListingManagementResponseDataFromJSONTyped(json, false);
}

export function GetListingManagementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingManagementResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'origin': json['origin'],
    'managingApp': CreateListingLinkResponseManagementManagingAppFromJSON(json['managingApp']),
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'externalId': !exists(json, 'externalId') ? undefined : json['externalId'],
    'channel': !exists(json, 'channel') ? undefined : json['channel'],
    'verification': !exists(json, 'verification') ? undefined : json['verification'],
    'linkedAt': !exists(json, 'linkedAt') ? undefined : json['linkedAt'],
    'crosslyShopFeeBps': json['crosslyShopFeeBps'],
    'openCommands': json['openCommands'],
    'attention': !exists(json, 'attention') ? undefined : CreateListingLinkResponseManagementAttentionFromJSON(json['attention']),
  };
}

export function GetListingManagementResponseDataToJSON(value?: GetListingManagementResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'origin': value.origin,
    'managingApp': CreateListingLinkResponseManagementManagingAppToJSON(value.managingApp),
    'platform': value.platform,
    'externalId': value.externalId,
    'channel': value.channel,
    'verification': value.verification,
    'linkedAt': value.linkedAt,
    'crosslyShopFeeBps': value.crosslyShopFeeBps,
    'openCommands': value.openCommands,
    'attention': CreateListingLinkResponseManagementAttentionToJSON(value.attention),
  };
}

