import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareSeryPerkResponseBadge,
  GetVaultMarketShareSeryPerkResponseBadgeFromJSON,
  GetVaultMarketShareSeryPerkResponseBadgeFromJSONTyped,
  GetVaultMarketShareSeryPerkResponseBadgeToJSON,
} from './GetVaultMarketShareSeryPerkResponseBadge.ts';
import {
  GetVaultMarketShareSeryPerkResponseViewingDays,
  GetVaultMarketShareSeryPerkResponseViewingDaysFromJSON,
  GetVaultMarketShareSeryPerkResponseViewingDaysFromJSONTyped,
  GetVaultMarketShareSeryPerkResponseViewingDaysToJSON,
} from './GetVaultMarketShareSeryPerkResponseViewingDays.ts';
import {
  GetVaultMarketShareSeryPerkResponseVisit,
  GetVaultMarketShareSeryPerkResponseVisitFromJSON,
  GetVaultMarketShareSeryPerkResponseVisitFromJSONTyped,
  GetVaultMarketShareSeryPerkResponseVisitToJSON,
} from './GetVaultMarketShareSeryPerkResponseVisit.ts';

export interface GetVaultMarketShareSeryPerkResponse {
  holder: boolean;
  shares: number;
  since?: string | null;
  pctText?: string | null;
  badge?: GetVaultMarketShareSeryPerkResponseBadge | null;
  visit?: GetVaultMarketShareSeryPerkResponseVisit | null;
  viewingDays: Array<GetVaultMarketShareSeryPerkResponseViewingDays>;
  roomOpen: boolean;
  perks: Array<string>;
}

export function GetVaultMarketShareSeryPerkResponseFromJSON(json: any): GetVaultMarketShareSeryPerkResponse {
  return GetVaultMarketShareSeryPerkResponseFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryPerkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryPerkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'holder': json['holder'],
    'shares': json['shares'],
    'since': !exists(json, 'since') ? undefined : json['since'],
    'pctText': !exists(json, 'pctText') ? undefined : json['pctText'],
    'badge': !exists(json, 'badge') ? undefined : GetVaultMarketShareSeryPerkResponseBadgeFromJSON(json['badge']),
    'visit': !exists(json, 'visit') ? undefined : GetVaultMarketShareSeryPerkResponseVisitFromJSON(json['visit']),
    'viewingDays': ((json['viewingDays'] as Array<any>).map(GetVaultMarketShareSeryPerkResponseViewingDaysFromJSON)),
    'roomOpen': json['roomOpen'],
    'perks': json['perks'],
  };
}

export function GetVaultMarketShareSeryPerkResponseToJSON(value?: GetVaultMarketShareSeryPerkResponse | null): any {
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
    'badge': GetVaultMarketShareSeryPerkResponseBadgeToJSON(value.badge),
    'visit': GetVaultMarketShareSeryPerkResponseVisitToJSON(value.visit),
    'viewingDays': ((value.viewingDays as Array<any>).map(GetVaultMarketShareSeryPerkResponseViewingDaysToJSON)),
    'roomOpen': value.roomOpen,
    'perks': value.perks,
  };
}

