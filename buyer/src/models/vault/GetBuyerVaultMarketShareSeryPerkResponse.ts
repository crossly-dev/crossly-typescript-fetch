import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketShareSeryPerkResponseBadge,
  GetBuyerVaultMarketShareSeryPerkResponseBadgeFromJSON,
  GetBuyerVaultMarketShareSeryPerkResponseBadgeFromJSONTyped,
  GetBuyerVaultMarketShareSeryPerkResponseBadgeToJSON,
} from './GetBuyerVaultMarketShareSeryPerkResponseBadge.ts';
import {
  GetBuyerVaultMarketShareSeryPerkResponseViewingDays,
  GetBuyerVaultMarketShareSeryPerkResponseViewingDaysFromJSON,
  GetBuyerVaultMarketShareSeryPerkResponseViewingDaysFromJSONTyped,
  GetBuyerVaultMarketShareSeryPerkResponseViewingDaysToJSON,
} from './GetBuyerVaultMarketShareSeryPerkResponseViewingDays.ts';
import {
  GetBuyerVaultMarketShareSeryPerkResponseVisit,
  GetBuyerVaultMarketShareSeryPerkResponseVisitFromJSON,
  GetBuyerVaultMarketShareSeryPerkResponseVisitFromJSONTyped,
  GetBuyerVaultMarketShareSeryPerkResponseVisitToJSON,
} from './GetBuyerVaultMarketShareSeryPerkResponseVisit.ts';

export interface GetBuyerVaultMarketShareSeryPerkResponse {
  holder: boolean;
  shares: number;
  since?: string | null;
  pctText?: string | null;
  badge?: GetBuyerVaultMarketShareSeryPerkResponseBadge | null;
  visit?: GetBuyerVaultMarketShareSeryPerkResponseVisit | null;
  viewingDays: Array<GetBuyerVaultMarketShareSeryPerkResponseViewingDays>;
  roomOpen: boolean;
  perks: Array<string>;
}

export function GetBuyerVaultMarketShareSeryPerkResponseFromJSON(json: any): GetBuyerVaultMarketShareSeryPerkResponse {
  return GetBuyerVaultMarketShareSeryPerkResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryPerkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryPerkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'holder': json['holder'],
    'shares': json['shares'],
    'since': !exists(json, 'since') ? undefined : json['since'],
    'pctText': !exists(json, 'pctText') ? undefined : json['pctText'],
    'badge': !exists(json, 'badge') ? undefined : GetBuyerVaultMarketShareSeryPerkResponseBadgeFromJSON(json['badge']),
    'visit': !exists(json, 'visit') ? undefined : GetBuyerVaultMarketShareSeryPerkResponseVisitFromJSON(json['visit']),
    'viewingDays': ((json['viewingDays'] as Array<any>).map(GetBuyerVaultMarketShareSeryPerkResponseViewingDaysFromJSON)),
    'roomOpen': json['roomOpen'],
    'perks': json['perks'],
  };
}

export function GetBuyerVaultMarketShareSeryPerkResponseToJSON(value?: GetBuyerVaultMarketShareSeryPerkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'holder': value.holder,
    'shares': value.shares,
    'since': value.since,
    'pctText': value.pctText,
    'badge': GetBuyerVaultMarketShareSeryPerkResponseBadgeToJSON(value.badge),
    'visit': GetBuyerVaultMarketShareSeryPerkResponseVisitToJSON(value.visit),
    'viewingDays': ((value.viewingDays as Array<any>).map(GetBuyerVaultMarketShareSeryPerkResponseViewingDaysToJSON)),
    'roomOpen': value.roomOpen,
    'perks': value.perks,
  };
}

