import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareSeryPerkResponseBadge,
  GetVaultMarketShareSeryPerkResponseBadgeFromJSON,
  GetVaultMarketShareSeryPerkResponseBadgeFromJSONTyped,
  GetVaultMarketShareSeryPerkResponseBadgeToJSON,
} from './GetVaultMarketShareSeryPerkResponseBadge.ts';
import {
  GetVaultMarketShareSeryPerkResponseVisit,
  GetVaultMarketShareSeryPerkResponseVisitFromJSON,
  GetVaultMarketShareSeryPerkResponseVisitFromJSONTyped,
  GetVaultMarketShareSeryPerkResponseVisitToJSON,
} from './GetVaultMarketShareSeryPerkResponseVisit.ts';
import {
  GetVaultMarketShareSeryResponsePerksViewingDays,
  GetVaultMarketShareSeryResponsePerksViewingDaysFromJSON,
  GetVaultMarketShareSeryResponsePerksViewingDaysFromJSONTyped,
  GetVaultMarketShareSeryResponsePerksViewingDaysToJSON,
} from './GetVaultMarketShareSeryResponsePerksViewingDays.ts';

export interface GetVaultMarketShareSeryResponsePerks {
  holder: boolean;
  shares: number;
  since?: string | null;
  pctText?: string | null;
  badge?: GetVaultMarketShareSeryPerkResponseBadge | null;
  visit?: GetVaultMarketShareSeryPerkResponseVisit | null;
  viewingDays: Array<GetVaultMarketShareSeryResponsePerksViewingDays>;
  roomOpen: boolean;
  perks: Array<string>;
}

export function GetVaultMarketShareSeryResponsePerksFromJSON(json: any): GetVaultMarketShareSeryResponsePerks {
  return GetVaultMarketShareSeryResponsePerksFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryResponsePerksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponsePerks {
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
    'viewingDays': ((json['viewingDays'] as Array<any>).map(GetVaultMarketShareSeryResponsePerksViewingDaysFromJSON)),
    'roomOpen': json['roomOpen'],
    'perks': json['perks'],
  };
}

export function GetVaultMarketShareSeryResponsePerksToJSON(value?: GetVaultMarketShareSeryResponsePerks | null): any {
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
    'viewingDays': ((value.viewingDays as Array<any>).map(GetVaultMarketShareSeryResponsePerksViewingDaysToJSON)),
    'roomOpen': value.roomOpen,
    'perks': value.perks,
  };
}

