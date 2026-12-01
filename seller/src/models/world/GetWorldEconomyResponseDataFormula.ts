import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldEconomyResponseDataFormula {
  net: string;
  creatorShare: string;
  toolbox: string;
  cosm: string;
  affiliate: string;
  maturity: string;
  payout: string;
  eligibility: string;
  creatorRewards: string;
  inGameAds: string;
  chargebacks: string;
}

export function GetWorldEconomyResponseDataFormulaFromJSON(json: any): GetWorldEconomyResponseDataFormula {
  return GetWorldEconomyResponseDataFormulaFromJSONTyped(json, false);
}

export function GetWorldEconomyResponseDataFormulaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEconomyResponseDataFormula {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'net': json['net'],
    'creatorShare': json['creatorShare'],
    'toolbox': json['toolbox'],
    'cosm': json['cosm'],
    'affiliate': json['affiliate'],
    'maturity': json['maturity'],
    'payout': json['payout'],
    'eligibility': json['eligibility'],
    'creatorRewards': json['creatorRewards'],
    'inGameAds': json['inGameAds'],
    'chargebacks': json['chargebacks'],
  };
}

export function GetWorldEconomyResponseDataFormulaToJSON(value?: GetWorldEconomyResponseDataFormula | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'net': value.net,
    'creatorShare': value.creatorShare,
    'toolbox': value.toolbox,
    'cosm': value.cosm,
    'affiliate': value.affiliate,
    'maturity': value.maturity,
    'payout': value.payout,
    'eligibility': value.eligibility,
    'creatorRewards': value.creatorRewards,
    'inGameAds': value.inGameAds,
    'chargebacks': value.chargebacks,
  };
}

