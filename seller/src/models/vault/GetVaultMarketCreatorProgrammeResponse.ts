import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketCreatorProgrammeResponse {
  shareBps: number;
  perTradeCapCents: number;
  lifetimeCapCents: number;
  attributionDays: number;
  floorBps: number;
  termsVersion: string;
  newTradersOnly: boolean;
  paidAs: string;
  terms: string;
  shareLabel: string;
  note: string;
}

export function GetVaultMarketCreatorProgrammeResponseFromJSON(json: any): GetVaultMarketCreatorProgrammeResponse {
  return GetVaultMarketCreatorProgrammeResponseFromJSONTyped(json, false);
}

export function GetVaultMarketCreatorProgrammeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreatorProgrammeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shareBps': json['shareBps'],
    'perTradeCapCents': json['perTradeCapCents'],
    'lifetimeCapCents': json['lifetimeCapCents'],
    'attributionDays': json['attributionDays'],
    'floorBps': json['floorBps'],
    'termsVersion': json['termsVersion'],
    'newTradersOnly': json['newTradersOnly'],
    'paidAs': json['paidAs'],
    'terms': json['terms'],
    'shareLabel': json['shareLabel'],
    'note': json['note'],
  };
}

export function GetVaultMarketCreatorProgrammeResponseToJSON(value?: GetVaultMarketCreatorProgrammeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shareBps': value.shareBps,
    'perTradeCapCents': value.perTradeCapCents,
    'lifetimeCapCents': value.lifetimeCapCents,
    'attributionDays': value.attributionDays,
    'floorBps': value.floorBps,
    'termsVersion': value.termsVersion,
    'newTradersOnly': value.newTradersOnly,
    'paidAs': value.paidAs,
    'terms': value.terms,
    'shareLabel': value.shareLabel,
    'note': value.note,
  };
}

