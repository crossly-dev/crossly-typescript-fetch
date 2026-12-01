import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMmResponseObligations {
  coveragePct?: number | null;
  updatedAt: Date;
  userId: string;
  day: string;
  reasons?: Array<string> | null;
  program: string;
  tier?: string | null;
  bookKey: string;
  level?: string | null;
  samples: number;
  inSpread: number;
  inHalfSpread: number;
  callsTotal: number;
  callsJoined: number;
  rfqInvited: number;
  rfqAnsweredFast: number;
  met?: boolean | null;
  coverageBps?: number | null;
}

export function GetVaultMarketMmResponseObligationsFromJSON(json: any): GetVaultMarketMmResponseObligations {
  return GetVaultMarketMmResponseObligationsFromJSONTyped(json, false);
}

export function GetVaultMarketMmResponseObligationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmResponseObligations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'coveragePct': !exists(json, 'coveragePct') ? undefined : json['coveragePct'],
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'day': json['day'],
    'reasons': !exists(json, 'reasons') ? undefined : json['reasons'],
    'program': json['program'],
    'tier': !exists(json, 'tier') ? undefined : json['tier'],
    'bookKey': json['bookKey'],
    'level': !exists(json, 'level') ? undefined : json['level'],
    'samples': json['samples'],
    'inSpread': json['inSpread'],
    'inHalfSpread': json['inHalfSpread'],
    'callsTotal': json['callsTotal'],
    'callsJoined': json['callsJoined'],
    'rfqInvited': json['rfqInvited'],
    'rfqAnsweredFast': json['rfqAnsweredFast'],
    'met': !exists(json, 'met') ? undefined : json['met'],
    'coverageBps': !exists(json, 'coverageBps') ? undefined : json['coverageBps'],
  };
}

export function GetVaultMarketMmResponseObligationsToJSON(value?: GetVaultMarketMmResponseObligations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'coveragePct': value.coveragePct,
    'updatedAt': (value.updatedAt.toISOString()),
    'userId': value.userId,
    'day': value.day,
    'reasons': value.reasons,
    'program': value.program,
    'tier': value.tier,
    'bookKey': value.bookKey,
    'level': value.level,
    'samples': value.samples,
    'inSpread': value.inSpread,
    'inHalfSpread': value.inHalfSpread,
    'callsTotal': value.callsTotal,
    'callsJoined': value.callsJoined,
    'rfqInvited': value.rfqInvited,
    'rfqAnsweredFast': value.rfqAnsweredFast,
    'met': value.met,
    'coverageBps': value.coverageBps,
  };
}

